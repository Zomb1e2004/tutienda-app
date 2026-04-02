<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import AddClient from "./AddClient.svelte";

  const dispatch = createEventDispatcher();

  let openAddClient = false;

  function handleSaved() {
    dispatch("saved");
  }
</script>

<div class="flex flex-col lg:flex-row lg:items-center gap-4">
  <!-- Text -->
  <div class="flex flex-col gap-1 max-w-full lg:max-w-2xl">
    <h2 class="text-xl sm:text-2xl font-semibold text-gray-900">
      Mis clientes
    </h2>

    <p class="text-sm text-gray-500 leading-relaxed">
      Aquí puedes visualizar todos los clientes registrados en el sistema,
      consultar su información principal como nombres y apellidos y estado, y
      mantener un mejor seguimiento de la relación con cada cliente.
    </p>
  </div>

  <!-- Button -->
  <button
    class="lg:ml-auto w-full sm:w-auto flex items-center justify-center gap-2
           bg-slate-900 text-white text-sm sm:text-base font-semibold
           px-4 py-2.5 rounded-lg cursor-pointer
           hover:bg-slate-700 transition-all duration-300"
    on:click={() => (openAddClient = true)}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width={1.5}
      stroke="currentColor"
      class="size-5 sm:size-6"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
      />
    </svg>
    Agregar cliente
  </button>
</div>

<AddClient bind:open={openAddClient} on:saved={handleSaved} />
