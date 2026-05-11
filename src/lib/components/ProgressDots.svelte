<script lang="ts">
  export let total = 0;
  export let active = 0;
  export let onSelect: (index: number) => void = () => {};
</script>

<div class="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 sm:flex" aria-label="flower progress">
  {#each Array(total) as _, index}
    <button
      class={`h-2.5 w-2.5 rounded-full border border-white/20 transition-all duration-300 ${
        index === active ? 'scale-125 bg-blush shadow-bloom' : 'bg-white/20'
      }`}
      aria-label={`Go to flower ${index + 1}`}
      aria-current={index === active}
      on:click={() => {
        console.log('[my-flowers] dot click', { index });
        onSelect(index);
      }}
    ></button>
  {/each}
</div>
