<script>
  import { fade } from "svelte/transition";
</script>

<main transition:fade={{ duration: 300 }} class="h-full w-full px-8 py-3.5">
  <slot></slot>
</main>
