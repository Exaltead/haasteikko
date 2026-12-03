use axum::{Router, http::HeaderName, routing::get};
use tower_http::cors::{Any, CorsLayer};

mod auth;
mod challenge;
mod challenge_answers;
mod database;
mod event;
mod library;
mod migrations;
mod preferences;
mod solution;
mod utils;

#[derive(Clone)]
struct AppState {
    jwks: jsonwebtoken::jwk::JwkSet,
    required_audience: String,
    database_path: String,
}

fn main() {
    // Must run before the Tokio runtime starts: set_var is only sound single-threaded.
    load_dotenv();
    tokio::runtime::Builder::new_multi_thread()
        .enable_all()
        .build()
        .expect("Failed to build Tokio runtime")
        .block_on(run());
}

/// Loads `KEY=VALUE` lines from `.env` (local dev only; prod uses systemd's EnvironmentFile).
/// Variables that are already set are not overridden.
fn load_dotenv() {
    let Ok(contents) = std::fs::read_to_string(".env") else {
        return;
    };
    for line in contents.lines() {
        let line = line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        let Some((key, value)) = line.split_once('=') else {
            continue;
        };
        let key = key.trim().trim_start_matches("export ").trim();
        let value = value.trim();
        let value = value
            .strip_prefix('"')
            .and_then(|v| v.strip_suffix('"'))
            .or_else(|| value.strip_prefix('\'').and_then(|v| v.strip_suffix('\'')))
            .unwrap_or(value);
        if std::env::var_os(key).is_none() {
            // SAFETY: called from main before any other threads are spawned.
            unsafe { std::env::set_var(key, value) };
        }
    }
}

async fn run() {
    let database_path =
        std::env::var("DATABASE_PATH").unwrap_or_else(|_| "database.sqlite".to_string());

    let jwks_url = std::env::var("JWKS_URL").expect("JWKS_URL must be set");
    let required_audience =
        std::env::var("REQUIRED_AUDIENCE").expect("REQUIRED_AUDIENCE must be set");

    let jwks = auth::fetch_jwks(&jwks_url)
        .await
        .expect("Failed to fetch JWKS");

    let migrations_path = std::env::var("MIGRATIONS_PATH").expect("MIGRATIONS_PATH must be set");

    let mut migrator = migrations::Migrator::new(&database_path, &migrations_path)
        .expect("Failed to create migrator");
    migrator.run_migrations().expect("Failed to run migrations");

    let app_state = AppState {
        jwks,
        required_audience,
        database_path,
    };

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers([
            HeaderName::from_static("authorization"),
            HeaderName::from_static("content-type"),
        ]);

    let app = Router::new()
        .route("/api/ping", get(ping))
        .nest("/api", library::library_routes())
        .nest("/api", challenge::routes())
        .nest("/api", solution::routes())
        .nest("/api", challenge_answers::routes())
        .nest("/api", preferences::routes())
        .nest("/api", event::routes())
        .with_state(app_state)
        .layer(cors);

    let port = std::env::var("PORT").unwrap_or_else(|_| "3000".to_string());
    // Loopback by default: in production nginx is the only client. Set BIND_ADDRESS=0.0.0.0 to
    // expose the API on all interfaces (e.g. inside a container).
    let host = std::env::var("BIND_ADDRESS").unwrap_or_else(|_| "127.0.0.1".to_string());
    let address = format!("{host}:{port}");
    println!("Listening on http://{}", address);
    let listener = tokio::net::TcpListener::bind(address).await.unwrap();
    axum::serve(listener, app).await.unwrap();
}

async fn ping() -> String {
    format!("PONG")
}
