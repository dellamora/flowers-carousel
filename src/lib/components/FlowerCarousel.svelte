<script lang="ts">
  import { onMount } from 'svelte';
  import type { Flower } from '$lib/data/flowers';
  import PolaroidCard from './PolaroidCard.svelte';
  import ProgressDots from './ProgressDots.svelte';

  export let flowers: Flower[] = [];
  export let active = 0;
  export let onChange: (index: number) => void = () => {};

  let startX = 0;
  let lastX = 0;
  let velocity = 0;
  let dragging = false;
  let dragOffset = 0;
  let wheelOffset = 0;
  let snapTimer: ReturnType<typeof setTimeout>;

  $: orbitPosition = active + dragOffset + wheelOffset;

  const wrapIndex = (index: number) => (index + flowers.length) % flowers.length;

  const circularOffset = (index: number, position: number) => {
    const raw = index - position;
    const half = flowers.length / 2;
    if (raw > half) return raw - flowers.length;
    if (raw < -half) return raw + flowers.length;
    return raw;
  };

  const setActive = (index: number) => {
    if (!flowers.length) return;

    active = wrapIndex(index);
    dragOffset = 0;
    wheelOffset = 0;
    console.log('[my-flowers] active flower', {
      index: active,
      id: flowers[active]?.id,
      title: flowers[active]?.title,
      src: flowers[active]?.src
    });
    onChange(active);
  };

  const next = () => {
    if (!flowers.length) return;
    console.log('[my-flowers] next button', { from: active, to: (active + 1) % flowers.length });
    setActive(active + 1);
  };

  const previous = () => {
    if (!flowers.length) return;
    console.log('[my-flowers] previous', {
      from: active,
      to: (active - 1 + flowers.length) % flowers.length
    });
    setActive(active - 1);
  };

  const cardTransform = (offset: number) => {
    const abs = Math.abs(offset);
    const angle = Math.max(-92, Math.min(92, offset * 34));
    const radians = (angle * Math.PI) / 180;
    const translateX = Math.sin(radians) * 92;
    const translateY = Math.abs(Math.sin(radians)) * -34 + (1 - Math.cos(radians)) * 16;
    const rotate = offset * 11 - 2;
    const scale = Math.max(0.48, 1 - abs * 0.16);

    return `translate3d(calc(-50% + ${translateX}%), calc(-50% + ${translateY}%), 0) rotate(${rotate}deg) scale(${scale})`;
  };

  const cardOpacity = (offset: number) => {
    const abs = Math.abs(offset);
    return Math.max(0, 1 - abs * 0.27);
  };

  const cardFilter = (offset: number) => {
    const abs = Math.abs(offset);
    const blur = Math.min(8, abs * 2.25);
    const brightness = Math.max(0.62, 1 - abs * 0.08);

    return `blur(${blur}px) brightness(${brightness})`;
  };

  const cardZIndex = (offset: number) => {
    return Math.round(80 - Math.abs(offset) * 12);
  };

  const snapToNearest = (position: number) => {
    if (!flowers.length) return;

    setActive(Math.round(position));
  };

  const handlePolaroidClick = (index: number, flower: Flower, offset: number) => {
    console.log('[my-flowers] polaroid click', { index, id: flower.id, title: flower.title, offset });
    setActive(index);
  };

  const handlePointerDown = (event: PointerEvent) => {
    dragging = true;
    startX = event.clientX;
    lastX = event.clientX;
    velocity = 0;
    dragOffset = 0;
    wheelOffset = 0;
    event.currentTarget instanceof HTMLElement && event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (!dragging) return;

    const delta = event.clientX - startX;
    velocity = event.clientX - lastX;
    lastX = event.clientX;
    dragOffset = Math.max(-2.45, Math.min(2.45, -delta / 150));
  };

  const handlePointerUp = (event: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    const delta = event.clientX - startX;
    const projectedPosition = active + dragOffset - velocity / 240;

    console.log('[my-flowers] orbital swipe', { delta, dragOffset, velocity });
    snapToNearest(Math.abs(delta) > 18 ? projectedPosition : active);
  };

  const handlePointerCancel = () => {
    dragging = false;
    snapToNearest(active + dragOffset);
  };

  const handleWheel = (event: WheelEvent) => {
    if (!flowers.length) return;

    event.preventDefault();
    clearTimeout(snapTimer);

    const dominantDelta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    wheelOffset = Math.max(-2.45, Math.min(2.45, wheelOffset + dominantDelta / 520));

    snapTimer = setTimeout(() => {
      snapToNearest(active + wheelOffset);
    }, 120);
  };

  onMount(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') next();
      if (event.key === 'ArrowLeft') previous();
    };

    window.addEventListener('keydown', handleKeydown);
    return () => {
      clearTimeout(snapTimer);
      window.removeEventListener('keydown', handleKeydown);
    };
  });
</script>

<div
  class="orbital-stage relative z-30 mx-auto mt-5 h-[50vh] w-full max-w-5xl touch-pan-y overflow-visible sm:mt-3 sm:h-[56vh]"
  role="region"
  aria-label="Orbital flower scroll"
  on:pointerdown={handlePointerDown}
  on:pointermove={handlePointerMove}
  on:pointerup={handlePointerUp}
  on:pointercancel={handlePointerCancel}
  on:wheel={handleWheel}
>
  <div class="orbit-glow pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[min(88vw,52rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.055]"></div>

  {#each flowers as flower, index (flower.id)}
    {@const offset = circularOffset(index, orbitPosition)}
    {#if Math.abs(offset) <= 3.25}
      <button
        class="orbital-polaroid absolute left-1/2 top-1/2 w-[min(68vw,21rem)] cursor-grab transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] active:cursor-grabbing sm:w-[21.5rem]"
        class:dragging
        aria-label={`Open ${flower.title}`}
        on:click={() => handlePolaroidClick(index, flower, offset)}
        tabindex={Math.abs(offset) < 0.5 ? 0 : -1}
        style:transform={cardTransform(offset)}
        style:opacity={cardOpacity(offset)}
        style:filter={cardFilter(offset)}
        style:z-index={cardZIndex(offset)}
      >
        <PolaroidCard {flower} active={Math.abs(offset) < 0.5} />
      </button>
    {/if}
  {/each}
</div>

<ProgressDots total={flowers.length} {active} onSelect={setActive} />

<style>
  .orbital-stage {
    perspective: 900px;
  }

  .orbital-polaroid.dragging {
    transition-duration: 120ms;
  }

  .orbit-glow {
    background:
      radial-gradient(circle at 50% 52%, rgba(255, 245, 237, 0.08), transparent 36%),
      radial-gradient(ellipse at 50% 50%, transparent 56%, rgba(255, 255, 255, 0.08) 57%, transparent 58%);
    transform: translate3d(-50%, -50%, -120px) rotateX(58deg);
  }
</style>
