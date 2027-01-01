import type { Page } from "@playwright/test"
import { test, expect } from "./test-auth"

/**
 * E2E tests: while adding a library item, existing items with a similar name are suggested, so a
 * re-read becomes a new event on the existing item instead of a duplicate item.
 */

async function login(page: Page) {
  await page.goto("/")
  await page.getByRole("button", { name: "Kirjaudu sisään" }).click()
  await page.waitForURL("/home")
}

async function addBook(page: Page, title: string, author: string): Promise<string> {
  await page.goto("/library")
  await page.getByRole("button", { name: "Lisää uusi" }).click()
  await page.getByLabel("Nimi").fill(title)
  await page.getByLabel("Kirjailija").fill(author)
  await page.getByRole("button", { name: "Tallenna" }).click()
  await expect(page).toHaveURL(/library\/[a-f0-9-]+/)
  return page.url()
}

test("Typing a known name suggests the existing book and adds a new reading to it", async ({
  authenticatedPage: page,
}) => {
  await login(page)
  const existingUrl = await addBook(page, "Kuolleet sielut", "Nikolai Gogol")

  await page.goto("/library")
  await page.getByRole("button", { name: "Lisää uusi" }).click()
  await page.getByLabel("Nimi").fill("kuoleet siel")

  const suggestions = page.getByTestId("duplicate-suggestions")
  await expect(suggestions).toBeVisible()
  await suggestions.getByRole("button", { name: /Kuolleet sielut/ }).click()

  const sheet = page.getByRole("dialog", { name: "Kuolleet sielut on jo kirjastossasi" })
  await expect(sheet).toBeVisible()
  await expect(sheet).toContainText("Luettu 1 kerran")
  await sheet.getByRole("button", { name: "Luin tämän uudelleen" }).click()

  // Lands on the existing item with the new-event modal open
  await expect(page).toHaveURL(existingUrl)
  await expect(page.getByTestId("duplicate-avoided-notice")).toBeVisible()
  await page.getByRole("button", { name: "Tallenna" }).click()
  await expect(page.getByText("Tapahtumat (2)")).toBeVisible()
})

test("Saving a near-identical book asks first, and can still save a separate copy", async ({
  authenticatedPage: page,
}) => {
  await login(page)
  const existingUrl = await addBook(page, "Sota ja rauha", "Leo Tolstoi")

  await page.goto("/library")
  await page.getByRole("button", { name: "Lisää uusi" }).click()
  await page.getByLabel("Nimi").fill("Sota ja rauha")
  await expect(page.getByTestId("duplicate-suggestions")).toBeVisible()
  await page.getByRole("button", { name: "Jatka uutena" }).click()
  await expect(page.getByTestId("duplicate-suggestions")).toBeHidden()

  // "Jatka uutena" already answered the question for the shown items, so no confirmation
  await page.getByLabel("Kirjailija").fill("Tolstoi")
  await page.getByRole("button", { name: "Tallenna" }).click()
  await expect(page).toHaveURL(/library\/[a-f0-9-]+/)
  expect(page.url()).not.toBe(existingUrl)

  // A third copy, this time without looking at the suggestions: the save asks
  await page.goto("/library")
  await page.getByRole("button", { name: "Lisää uusi" }).click()
  await page.getByLabel("Nimi").fill("Sota ja rauha")
  await page.getByLabel("Kirjailija").fill("Tolstoi")
  await page.getByRole("button", { name: "Tallenna" }).click()

  const sheet = page.getByRole("dialog", { name: "Tallennetaanko toisena kappaleena?" })
  await expect(sheet).toBeVisible()
  await sheet.getByRole("button", { name: "Tallenna silti uutena" }).click()
  await expect(page).toHaveURL(/library\/[a-f0-9-]+/)
  await expect(sheet).toBeHidden()
})
