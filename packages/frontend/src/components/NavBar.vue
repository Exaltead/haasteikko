<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import IconButton from './Basics/IconButton.vue';
import BrandedButton from './Basics/BrandedButton.vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/plugins/AuthService';

const { logout } = useAuth();

const navOpen = ref(false)

const navClassName = computed<string>(() => {
  return navOpen.value ? "md:block" : "hidden md:block"
})

function toggleNavOpen() {
  navOpen.value = !navOpen.value
}

const router = useRouter()

watch(router.currentRoute, () => { navOpen.value = false })

const showNavLinks = computed(() => {
  return router.currentRoute.value.name !== "login"
})

const navLinkClass = "text-on-primary font-medium underline-offset-4 hover:underline"

async function doLogout() {
  navOpen.value = false
  await logout()
}


</script>

<template>
  <div v-if="showNavLinks" class="md:flex bg-primary p-2 md:flex justify-between md:items-center">
    <div class="flex flex-row gap-6 items-center">
      <IconButton icon="Menu" label="Valikko" icon-class="text-on-primary" class="md:hidden"
        :aria-expanded="navOpen" @click="toggleNavOpen" />
      <RouterLink :to="{ name: 'home' }" class="flex flex-row items-center gap-2">
        <BrandedButton icon="Home" variant="secondary" :isPill="true" />
        <h1 class="font-bold text-ink">Haasteikko</h1>
      </RouterLink>
    </div>


    <div class="left-0 md:static absolute md:w-auto bg-primary w-full" :class="navClassName">
      <div class="md:flex md:flex-row p-4 md:py-0 md:gap-10 items-center">
        <div class="h-fit">
          <RouterLink :to="{ name: 'home' }" :class="navLinkClass"
            exact-active-class="underline decoration-2">
            <span class="cursor-pointer">Koti</span>
          </RouterLink>
        </div>
        <div class="h-fit">
          <RouterLink :to="{ name: 'library' }" :class="navLinkClass"
            active-class="underline decoration-2">
            <span class="cursor-pointer">Kirjasto</span>
          </RouterLink>
        </div>
        <div class="h-fit">
          <RouterLink :to="{ name: 'challenges' }" :class="navLinkClass"
            active-class="underline decoration-2">
            <span class="cursor-pointer">Haasteet</span>
          </RouterLink>
        </div>
        <div class="h-fit">
          <RouterLink :to="{ name: 'manageChallenges' }" :class="navLinkClass"
            active-class="underline decoration-2">
            <span class="cursor-pointer">Hallinnoi haasteita</span>
          </RouterLink>
        </div>


        <div class="mt-10 md:mt-0 md:px-4 text-ink border border-strong w-fit p-2 rounded-lg">
          <button :onClick="doLogout" class="cursor-pointer">Kirjaudu ulos</button>
        </div>
      </div>

    </div>

  </div>
  <div v-else class="bg-primary p-2">
    <h1 class="font-bold text-ink">Haasteikko</h1>
  </div>
</template>
