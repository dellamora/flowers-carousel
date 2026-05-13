<script lang="ts">
  import { Menu } from 'lucide-svelte';
  import { base } from '$app/paths';
  import FloatingPetals from '$lib/components/FloatingPetals.svelte';
  import FlowerCarousel from '$lib/components/FlowerCarousel.svelte';
  import { flowers } from '$lib/data/flowers';

  let active = 0;
  $: activeFlower = flowers[active];
</script>

<svelte:head>
  <title>My Flowers</title>
  <meta
    name="description"
    content="Tiny pretty things, saved from him."
  />
</svelte:head>

<main class="relative h-screen overflow-hidden bg-ink text-paper">
  <div class="absolute inset-0 bg-charcoal"></div>

  {#each flowers as flower, index (flower.id)}
    <div
      class="absolute inset-0 bg-cover bg-center transition-opacity duration-[1600ms] ease-out"
      class:opacity-100={index === active}
      class:opacity-0={index !== active}
      style:background-image={`url(${flower.src})`}
    ></div>
  {/each}

  <div class="absolute inset-0 scale-[1.03] bg-cover bg-center blur-sm opacity-85 transition-all duration-[1800ms] ease-out" style:background-image={`url(${activeFlower.src})`}></div>
  <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(143,66,86,0.12),transparent_34%),linear-gradient(180deg,rgba(5,5,5,0.26),rgba(5,5,5,0.72)_76%)]"></div>
  <div class="grain absolute inset-0 opacity-70"></div>

  <header class="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-5 py-5 sm:px-8">
    <a href={base || '/'} class="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-paper/90">
      my flowers ✽
    </a>
    <button class="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.045] text-paper/85 backdrop-blur-xl" aria-label="Menu" on:click={() => console.log('[my-flowers] menu click')}>
      <Menu size={19} strokeWidth={1.6} />
    </button>
  </header>

  <FloatingPetals />

  <section class="relative z-30 flex h-full flex-col items-center justify-center px-5 pb-24 pt-14 text-center sm:pb-20 sm:pt-12">
    <div class="-translate-y-8 sm:-translate-y-10">
      <p class="mb-3 font-mono text-[0.62rem] uppercase tracking-[0.38em] text-blush/85 animate-[intro_900ms_ease-out_80ms_both]">
        archive no. {String(activeFlower.id).padStart(2, '0')}
      </p>

      <h1 class="max-w-[11ch] font-serif text-[clamp(3.8rem,9vw,8.4rem)] font-semibold leading-[0.78] tracking-normal text-paper animate-[intro_950ms_ease-out_140ms_both]">
        tiny pretty
        <span class="block italic text-paper/90">things</span>
      </h1>

    </div>

    <FlowerCarousel flowers={flowers} bind:active onChange={(index) => (active = index)} />
  </section>

  <p class="fixed bottom-7 left-1/2 z-40 w-[min(82vw,34rem)] -translate-x-1/2 text-center font-mono text-[0.72rem] leading-6 tracking-[0.08em] text-muted animate-[intro_950ms_ease-out_220ms_both]">
    little bits of love i keep coming back to.
  </p>

  <div class="fixed bottom-6 left-5 z-40 hidden max-w-[11rem] font-mono text-[0.58rem] uppercase leading-5 tracking-[0.24em] text-muted/70 sm:block">
    {activeFlower.title}<br />
    <span class="text-blush/80">{activeFlower.artist}</span>
  </div>
</main>

<style>
  @keyframes intro {
    from {
      opacity: 0;
      transform: translate3d(0, 22px, 0);
      filter: blur(8px);
    }

    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
      filter: blur(0);
    }
  }
</style>
