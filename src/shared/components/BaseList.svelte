<script lang="ts">
  export let items: any[] = [];
  export let keyField: string = "id";

  export let itemsName: string = "item";
  export let currentPage: number = 1;
  export let totalPages: number = 1;
  export let totalItems: number = 0;

  export let withPagination: boolean = true;

  export let prevPage: () => void;
  export let nextPage: () => void;
</script>

<div class="mt-3.5 flex flex-col flex-1 gap-4">
  <!-- Counter badge -->
  <div
    class="self-start sm:self-auto flex items-center gap-2
           text-xs sm:text-sm font-medium
           text-indigo-700 bg-indigo-50
           px-3 py-1.5 rounded-full
           border border-indigo-100"
  >
    <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
    Mostrando {items.length} de {totalItems}
    {totalItems === 1 ? itemsName : `${itemsName}s`}
  </div>

  <!-- LIST -->
  <div class="flex-1">
    <ul
      class="divide-y divide-gray-200
             border border-dashed border-gray-300
             rounded-xl overflow-hidden"
    >
      {#each items as item (item[keyField])}
        <li
          class="flex flex-col gap-3
                 sm:flex-row sm:items-center sm:justify-between
                 p-4 hover:bg-gray-50 transition-colors"
        >
          <!-- SLOT ITEM -->
          <slot name="item" {item} />
        </li>
      {/each}
    </ul>
  </div>

  <!-- PAGINATION -->
  {#if withPagination}
    <div
      class="flex flex-col sm:flex-row
             items-center justify-between
             gap-3 text-sm"
    >
      <button
        class="cursor-pointer w-full sm:w-auto px-4 py-2 border rounded-lg
               hover:bg-gray-100 transition-colors
               disabled:opacity-50 disabled:cursor-not-allowed"
        on:click={prevPage}
        disabled={currentPage === 1}
      >
        Anterior
      </button>

      <span class="text-gray-600 text-center">
        Página {currentPage} de {totalPages}
      </span>

      <button
        class="cursor-pointer w-full sm:w-auto px-4 py-2 border rounded-lg
               hover:bg-gray-100 transition-colors
               disabled:opacity-50 disabled:cursor-not-allowed"
        on:click={nextPage}
        disabled={currentPage === totalPages}
      >
        Siguiente
      </button>
    </div>
  {/if}
</div>
