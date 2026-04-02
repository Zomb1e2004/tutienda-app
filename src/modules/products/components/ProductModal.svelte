<script lang="ts">
  import type { Product } from "../models/product.model";
  import BaseModal from "../../../shared/components/BaseModal.svelte";

  export let open: boolean = false;
  export let product: Product | null = null;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency: "PEN",
    }).format(value);

  $: initials = product ? product.name.charAt(0).toUpperCase() : "";
</script>

<BaseModal bind:open>
  {#if product}
    <div class="flex flex-col gap-6 w-full">
      <!-- Header / Avatar -->
      <div
        class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 border-b border-gray-100 pb-5"
      >
        <div
          class="shrink-0 flex self-center sm:self-auto h-16 w-16 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-linear-to-tr from-emerald-400 to-teal-500 text-2xl font-bold text-white shadow-md ring-4 ring-emerald-50"
        >
          {initials}
        </div>
        <div
          class="flex flex-col items-center sm:items-start text-center sm:text-left gap-1.5 w-full min-w-0"
        >
          <h2
            class="text-lg sm:text-xl font-bold text-gray-900 leading-tight w-full wrap-break-word"
          >
            {product.name}
          </h2>
          <span
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold {product.status
              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
              : 'bg-red-50 text-red-700 ring-1 ring-red-200'}"
          >
            <span
              class="w-1.5 h-1.5 rounded-full {product.status
                ? 'bg-emerald-500'
                : 'bg-red-500'}"
            ></span>
            {product.status ? "Activo" : "Inactivo"}
          </span>
        </div>
      </div>

      <!-- Info Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6">
        <!-- Stock -->
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            Stock Actual
          </p>
          <div
            class="flex items-center justify-center sm:justify-start gap-2 mt-0.5"
          >
            <span
              class="flex h-6 items-center justify-center rounded bg-gray-100 px-2.5 text-sm font-bold text-gray-900 border border-gray-200"
            >
              {product.stock}
            </span>
          </div>
        </div>

        <!-- Ventas Totales -->
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            Ventas Totales
          </p>
          <div
            class="flex items-center justify-center sm:justify-start gap-2 mt-0.5"
          >
            <span
              class="flex h-6 items-center justify-center rounded bg-gray-100 px-2.5 text-sm font-bold text-gray-900 border border-gray-200"
            >
              {product.totalSales}
            </span>
          </div>
        </div>

        <!-- Precio compra -->
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            Precio Compra
          </p>
          <p class="text-sm font-semibold text-gray-800 wrap-break-word">
            {formatCurrency(product.purchasePrice)}
          </p>
        </div>

        <!-- Precio venta -->
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            Precio Venta
          </p>
          <p class="text-sm font-semibold text-gray-800 wrap-break-word">
            {formatCurrency(product.salePrice)}
          </p>
        </div>

        <!-- ¿Rentable? -->
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            ¿Rentable?
          </p>
          <p
            class="text-sm font-bold {product.salePrice >
            product.purchasePrice / product.initialStock
              ? 'text-emerald-600'
              : 'text-red-600'}"
          >
            {product.salePrice > product.purchasePrice / product.initialStock
              ? "Sí"
              : "No"}
          </p>
        </div>

        <!-- Ganancia estimada -->
        <div class="flex flex-col gap-1 text-center sm:text-left sm:col-span-2">
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            Ganancia Estimada
          </p>
          <p
            class="text-sm font-bold {product.salePrice * product.initialStock -
              product.purchasePrice >=
            0
              ? 'text-emerald-600'
              : 'text-red-600'}"
          >
            {formatCurrency(
              product.salePrice * product.initialStock - product.purchasePrice,
            )}
          </p>
          <p class="text-xs font-medium text-gray-400 mt-0.5">
            Beneficio proyectado al vender el stock inicial completo.
          </p>
        </div>
      </div>

      <!-- ID Footer (Optional Info) -->
      <div
        class="rounded-lg bg-gray-50 p-4 border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 mt-2"
      >
        <span
          class="text-[11px] uppercase tracking-wider font-bold text-gray-400 text-center sm:text-left"
          >ID Producto</span
        >
        <span
          class="text-xs font-mono text-gray-600 bg-white ring-1 ring-gray-200 px-2 py-1.5 rounded break-all text-center"
          >{product.id}</span
        >
      </div>

      <!-- Botón -->
      <button
        class="mt-1 w-full cursor-pointer rounded-xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-gray-900/20
               transition-all duration-300 hover:bg-gray-800 hover:-translate-y-0.5 active:scale-95 active:shadow-sm"
        on:click={() => (open = false)}
      >
        Cerrar ventana
      </button>
    </div>
  {/if}
</BaseModal>
