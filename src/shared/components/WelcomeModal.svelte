<script lang="ts">
  import BaseModal from "./BaseModal.svelte";
  import { onMount } from "svelte";

  let open = false;
  let initialized = false;

  onMount(() => {
    const hasSeen = localStorage.getItem("hasSeenWelcome");
    if (!hasSeen) {
      open = true;
    }
    initialized = true;
  });

  $: if (initialized && !open) {
    localStorage.setItem("hasSeenWelcome", "true");
  }

  const close = () => {
    open = false;
  };
</script>

<BaseModal bind:open>
  <div class="flex flex-col items-center justify-center py-4 text-center gap-4">
    <div
      class="h-20 w-20 flex items-center justify-center rounded-full bg-linear-to-tr from-amber-400 to-orange-500 text-white shadow-xl shadow-orange-500/20 ring-4 ring-orange-50 hover:scale-105 transition-transform"
    >
      <span class="text-4xl translate-y-[-2px]">👋</span>
    </div>

    <h2 class="text-3xl font-bold text-gray-900 mt-2 tracking-tight">¡Hola!</h2>

    <div class="flex flex-col gap-3 max-w-[320px] mx-auto mt-1">
      <p class="text-sm font-medium text-gray-500">
        Te damos la bienvenida al sistema.
      </p>
      <div
        class="rounded-lg bg-orange-50/80 p-3.5 border border-orange-100/80 text-orange-800 text-xs text-left leading-relaxed shadow-sm"
      >
        <strong class="font-bold">Aviso importante:</strong> Este software es un
        proyecto básico y se encuentra en una fase <em>Alpha</em> temprana. Fue creado
        para contextos pequeños; no está preparado para el flujo de grandes negocios
        y sus funcionalidades aún son limitadas. Te recomendamos explorarlo teniendo
        en cuenta estos límites.
      </div>
    </div>

    <button
      class="mt-4 w-full cursor-pointer rounded-xl bg-gray-900 px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-md shadow-gray-900/20
             transition-all duration-300 hover:bg-gray-800 hover:-translate-y-0.5 active:scale-95 active:shadow-sm"
      on:click={close}
    >
      Entendido
    </button>
  </div>
</BaseModal>
