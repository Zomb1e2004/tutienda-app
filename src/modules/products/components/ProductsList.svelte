<script lang="ts">
  import BaseList from "../../../shared/components/BaseList.svelte";
  import type { Product } from "../models/product.model";
  import { productService } from "../services/product.service";
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  /* DATA */
  export let products: Product[] = [];
  export let pageSize: number = 10;

  /* CUSTOMIZATION */
  export let showStock: boolean = true;
  export let showTotalSales: boolean = false;
  export let showProfitability: boolean = false;

  export let withButtonRemove: boolean = false;
  export let withButtonToggleStatus: boolean = false;

  /* OPTIONAL LABELS */
  export let removeLabel: string = "Eliminar";
  export let activateLabel: string = "Reactivar";
  export let deactivateLabel: string = "Desactivar";

  let currentPage = 1;
  let loadingId: string | null = null;

  /* PAGINATION */
  $: totalPages = Math.max(1, Math.ceil(products.length / pageSize));

  $: paginatedProducts = products.slice(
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
  async function toggleStatus(product: Product) {
    loadingId = product.id;

    try {
      await productService.update(product.id, {
        status: !product.status,
      });

      dispatch("updated");
    } catch (error) {
      console.error("Error actualizando producto:", error);
    } finally {
      loadingId = null;
    }
  }

  async function removeProduct(product: Product) {
    loadingId = product.id;

    try {
      await productService.remove(product.id);
      dispatch("updated");
    } catch (error) {
      console.error("Error eliminando producto:", error);
    } finally {
      loadingId = null;
    }
  }
</script>

<BaseList
  items={paginatedProducts}
  totalItems={products.length}
  itemsName={"producto"}
  {currentPage}
  {totalPages}
  {prevPage}
  {nextPage}
>
  <svelte:fragment slot="item" let:item>
    <div
      class="flex flex-col sm:flex-row sm:items-center
             justify-between gap-3 w-full"
    >
      <!-- INFO -->
      <div class="flex flex-col min-w-0">
        <span class="font-semibold text-gray-900 truncate">
          {item.name}
        </span>

        <span class="text-xs text-gray-400 break-all">
          ID: {item.id}
        </span>
      </div>

      <!-- EXTRA INFO -->
      <div
        class="flex flex-wrap items-center gap-2
               text-sm"
      >
        {#if showStock}
          <span
            class="px-2.5 py-1 rounded-md font-medium transition-colors"
            class:bg-red-100={item.stock <= 5}
            class:text-red-600={item.stock <= 5}
            class:bg-gray-100={item.stock > 5}
            class:text-gray-700={item.stock > 5}
          >
            Stock: {item.stock}
          </span>
        {/if}

        {#if showTotalSales}
          <span
            class="px-2.5 py-1 rounded-md font-medium transition-colors"
            class:bg-red-100={item.totalSales <= 5}
            class:text-red-600={item.totalSales <= 5}
            class:bg-yellow-100={item.totalSales > 5 && item.totalSales <= 20}
            class:text-yellow-700={item.totalSales > 5 && item.totalSales <= 20}
            class:bg-green-100={item.totalSales > 20}
            class:text-green-700={item.totalSales > 20}
          >
            Ventas: {item.totalSales}
          </span>
        {/if}

        {#if showProfitability}
          <span
            class="px-2.5 py-1 rounded-md font-medium transition-colors bg-emerald-100 text-emerald-700"
          >
            Margen: {new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(item.salePrice - item.purchasePrice)}
          </span>
        {/if}

        <!-- ACTIONS -->
        {#if withButtonRemove || withButtonToggleStatus}
          <div class="flex items-center gap-2 ml-1">
            {#if withButtonToggleStatus}
              <button
                class="text-xs font-medium px-3 py-1.5 rounded-md
                       bg-blue-50 text-blue-600
                       hover:bg-blue-100
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition"
                disabled={loadingId === item.id}
                on:click={() => toggleStatus(item)}
              >
                {item.status ? deactivateLabel : activateLabel}
              </button>
            {/if}

            {#if withButtonRemove}
              <button
                class="text-xs font-medium px-3 py-1.5 rounded-md
                       bg-red-50 text-red-600
                       hover:bg-red-100
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition"
                disabled={loadingId === item.id}
                on:click={() => removeProduct(item)}
              >
                {removeLabel}
              </button>
            {/if}
          </div>
        {/if}
      </div>
    </div>
  </svelte:fragment>
</BaseList>
