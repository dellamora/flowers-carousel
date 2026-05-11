<script lang="ts">
  const petals = Array.from({ length: 18 }, (_, index) => ({
    id: index,
    left: 4 + ((index * 17) % 92),
    size: 8 + ((index * 7) % 18),
    delay: (index % 9) * -2.2,
    duration: 18 + ((index * 5) % 16),
    drift: index % 2 === 0 ? 32 : -36,
    opacity: 0.13 + (index % 5) * 0.045
  }));
</script>

<div class="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
  {#each petals as petal}
    <span
      class="petal absolute top-[-8vh] rounded-full bg-blush/70 blur-[0.2px]"
      style:left={`${petal.left}%`}
      style:width={`${petal.size}px`}
      style:height={`${Math.round(petal.size * 1.65)}px`}
      style:opacity={petal.opacity}
      style:animation-delay={`${petal.delay}s`}
      style:animation-duration={`${petal.duration}s`}
      style:--drift={`${petal.drift}px`}
    ></span>
  {/each}
</div>

<style>
  .petal {
    transform: translate3d(0, -10vh, 0) rotate(24deg);
    border-radius: 75% 25% 70% 30% / 65% 28% 72% 35%;
    box-shadow: 0 0 18px rgba(217, 143, 163, 0.24);
    animation: fall linear infinite;
  }

  @keyframes fall {
    0% {
      transform: translate3d(0, -12vh, 0) rotate(0deg);
    }

    50% {
      transform: translate3d(var(--drift), 52vh, 0) rotate(190deg);
    }

    100% {
      transform: translate3d(calc(var(--drift) * -0.55), 112vh, 0) rotate(380deg);
    }
  }
</style>
