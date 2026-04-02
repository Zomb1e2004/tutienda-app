<script lang="ts">
  import BaseList from "../../../shared/components/BaseList.svelte";
  import type { Sale } from "../models/sale.model";
  import { saleService } from "../services/sales.service";
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  /* DATA */
  export let sales: Sale[] = [];
  export let pageSize: number = 10;

  /* CUSTOMIZATION */
  export let withButtonCancel: boolean = false;

  /* OPTIONAL LABEL */
  export let cancelLabel: string = "Cancelar venta";

  let currentPage = 1;
  let loadingId: string | null = null;

  /* PAGINATION */
  $: totalPages = Math.max(1, Math.ceil(sales.length / pageSize));

  $: paginatedSales = sales.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  function prevPage() {
    if (currentPage > 1) currentPage--;
  }

  function nextPage() {
    if (currentPage < totalPages) currentPage++;
  }

  /* ACTIONS */
  async function cancelSale(sale: Sale) {
    loadingId = sale.id;

    try {
      await saleService.remove(sale.id);
      dispatch("updated");
    } catch (error) {
      console.error("Error cancelando venta:", error);
    } finally {
      loadingId = null;
    }
  }
</script>

<BaseList
  items={paginatedSales}
  totalItems={sales.length}
  {currentPage}
  {totalPages}
  {prevPage}
  {nextPage}
>
  <svelte:fragment slot="item" let:item>
    <!-- INFO -->
    <div class="flex flex-col min-w-0 flex-1">
      <span class="font-semibold text-gray-900 truncate leading-tight">
        Venta #{item.id}
      </span>

      <span class="text-xs text-gray-500 truncate mt-1">
        Cliente: {item.clientName}
      </span>
    </div>

    <!-- EXTRA INFO -->
    <div
      class="flex flex-col xs:flex-row
             items-stretch sm:items-center
             gap-2.5 w-full sm:w-auto ml-auto sm:ml-0"
    >
      <span
        class="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-sm font-medium whitespace-nowrap"
      >
        S/ {item.total.toFixed(2)}
      </span>

      {#if withButtonCancel}
        <button
          class="px-3 cursor-pointer py-1.5 rounded-lg bg-red-100 text-red-600 text-xs font-medium hover:bg-red-200 transition-colors disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
          disabled={loadingId === item.id}
          on:click={() => cancelSale(item)}
        >
          {cancelLabel}
        </button>
      {/if}
    </div>
  </svelte:fragment>
</BaseList>
