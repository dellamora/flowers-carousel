<script lang="ts">
  import type { Flower } from '$lib/data/flowers';

  export let flower: Flower;
  export let active = false;
</script>

<article
  class="w-full origin-center select-none rounded-[3px] bg-paper p-3 pb-9 shadow-paper transition-shadow duration-700 ease-out sm:p-4 sm:pb-11"
  class:shadow-bloom={active}
  aria-hidden={!active}
>
  <div class="aspect-[4/5] overflow-hidden bg-ink">
    <img
      class="h-full w-full object-cover"
      src={flower.src}
      alt={flower.title}
      draggable="false"
    />
  </div>

  <div class="mt-4 grid min-h-[3.35rem] grid-cols-[minmax(0,1fr)_auto] items-start gap-4 text-left text-ink sm:min-h-[3.75rem]">
    <div class="min-w-0 self-start">
      <p class="truncate font-script text-[1.55rem] leading-[0.95] text-wine sm:text-[1.9rem]">{flower.title}</p>
      <p class="mt-1 truncate font-mono text-[0.55rem] uppercase tracking-[0.24em] text-black/45">
        {flower.date}
      </p>
    </div>
    <span class="pt-1 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-black/35">{flower.id}</span>
  </div>
</article>
