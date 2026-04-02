<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import AddProduct from "./AddProduct.svelte";

  const dispatch = createEventDispatcher();

  let openAddProduct = false;

  function handleSaved() {
    dispatch("saved");
  }
</script>

<div class="flex flex-col sm:flex-row sm:items-center gap-4 w-full">
  <!-- HEADER / INFO -->
  <div class="flex flex-col gap-2 sm:flex-1">
    <h2 class="text-xl sm:text-2xl font-semibold text-gray-900">
      ¿En dónde estoy?
    </h2>

    <p class="text-sm sm:text-base text-gray-500">
      Te encuentras en la página de productos, donde podrás visualizar y
      gestionar el inventario del sistema. Aquí tendrás acceso a la lista de
      productos con opciones de filtros y ordenamiento, realizar consultas
      rápidas por nombre o ID, revisar métricas relevantes como productos con
      bajo stock y los más o menos vendidos, además de utilizar las opciones
      para añadir, inhabilitar o actualizar productos mediante su respectivo
      modal.
    </p>
  </div>

  <!-- BOTÓN -->
  <button
    class="sm:ml-auto w-full sm:w-auto flex items-center justify-center gap-2
           bg-slate-900 text-white text-base sm:text-lg font-semibold
           px-4 py-2.5 rounded-lg cursor-pointer hover:bg-slate-700
           transition-all duration-300"
    on:click={() => (openAddProduct = true)}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width={1.5}
      stroke="currentColor"
      class="w-6 h-6"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    </svg>
    Agregar producto
  </button>
</div>

<AddProduct bind:open={openAddProduct} on:saved={handleSaved} />
