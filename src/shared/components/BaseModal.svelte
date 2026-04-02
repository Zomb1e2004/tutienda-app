<script lang="ts">
  import { fade, scale } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { onDestroy } from "svelte";

  export let open: boolean = false;
  export let title: string = "";

  const close = () => {
    open = false;
  };

  const handleDialogKeydown = (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  };

  $: {
    if (typeof window !== "undefined") {
      if (open) {
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
      }
    }
  }

  onDestroy(() => {
    if (typeof window !== "undefined") {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
  });
</script>

{#if open}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
    transition:fade={{ duration: 200 }}
    on:keydown={handleDialogKeydown}
    role="presentation"
  >
    <div
      class="w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl p-6 relative outline-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      tabindex="-1"
      on:click|stopPropagation
      on:keydown={handleDialogKeydown}
      transition:scale={{
        duration: 220,
        start: 0.95,
        opacity: 0,
        easing: cubicOut,
      }}
    >
      {#if title}
        <div class="mb-5 pr-6">
          <h2 id="modal-title" class="text-base font-semibold text-gray-900">
            {title}
          </h2>
          <div class="mt-3 border-t border-gray-100"></div>
        </div>
      {/if}

      <slot />

      <button
        type="button"
        class="absolute cursor-pointer top-3.5 right-3.5 w-7 h-7 flex items-center justify-center rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors duration-150"
        aria-label="Cerrar"
        on:click={close}
      >
        ✕
      </button>
    </div>
  </div>
{/if}
