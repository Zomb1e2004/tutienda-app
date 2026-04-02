<script lang="ts">
  import BaseModal from "../../../shared/components/BaseModal.svelte";
  import { createEventDispatcher, onMount } from "svelte";
  import { toast } from "svelte-sonner";

  import type { Product } from "../../products/models/product.model";
  import type { Client } from "../../clients/models/client.model";
  import type { Sale } from "../models/sale.model";
  import type { SaleDetail } from "../models/saleDetail.model";

  import { productService } from "../../products/services/product.service";
  import { clientService } from "../../clients/services/client.service";
  import { saleService } from "../services/sales.service";

  export let open: boolean = false;
  const dispatch = createEventDispatcher();

  let products: Product[] = [];
  let clients: Client[] = [];

  let filteredProducts: Product[] = [];
  let filteredClients: Client[] = [];

  let clientQuery = "";
  let selectedClient: Client | null = null;
  let isClientDropdownOpen = false;

  let productQuery = "";
  let selectedProduct: Product | null = null;
  let isProductDropdownOpen = false;

  let quantity: number | null = null;
  let details: SaleDetail[] = [];
  let isLoading = true;

  onMount(async () => {
    try {
      const allProducts = await productService.getAll();
      products = allProducts.filter((p) => p.status);

      const allClients = await clientService.getAll();
      clients = allClients.filter((c) => c.status);
    } catch {
      toast.error("Error cargando datos iniciales.");
    } finally {
      isLoading = false;
    }
  });

  $: filteredClients =
    clientQuery.trim() === ""
      ? clients.slice(0, 5)
      : clients.filter(
          (c) =>
            c.firstnames.toLowerCase().includes(clientQuery.toLowerCase()) ||
            (c.lastnames &&
              c.lastnames.toLowerCase().includes(clientQuery.toLowerCase())),
        );

  $: filteredProducts =
    productQuery.trim() === ""
      ? products.slice(0, 5)
      : products.filter((p) =>
          p.name.toLowerCase().includes(productQuery.toLowerCase()),
        );

  $: if (clientQuery !== (selectedClient?.firstnames || "")) {
    selectedClient = null;
  }

  $: if (productQuery !== (selectedProduct?.name || "")) {
    selectedProduct = null;
  }

  function selectClient(client: Client) {
    selectedClient = client;
    clientQuery = client.firstnames;
    isClientDropdownOpen = false;
  }

  function selectProduct(product: Product) {
    selectedProduct = product;
    productQuery = product.name;
    isProductDropdownOpen = false;
  }

  function addProduct() {
    if (!selectedProduct) {
      toast.error("Seleccione un producto.");
      return;
    }

    if (!quantity || quantity <= 0) {
      toast.error("Cantidad inválida.");
      return;
    }

    const salePrice =
      Math.round(parseFloat(String(selectedProduct.salePrice)) * 100) / 100;
    const purchasePrice =
      Math.round(parseFloat(String(selectedProduct.purchasePrice)) * 100) / 100;
    const subtotal = Math.round(salePrice * quantity * 100) / 100;

    const detail: SaleDetail = {
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      quantity,
      purchasePrice,
      salePrice,
      subtotal,
    };

    details = [...details, detail];

    selectedProduct = null;
    productQuery = "";
    quantity = null;
  }

  $: totalAmount =
    Math.round(details.reduce((acc, d) => acc + d.subtotal, 0) * 100) / 100;

  const resetForm = () => {
    clientQuery = "";
    selectedClient = null;
    productQuery = "";
    selectedProduct = null;
    quantity = null;
    details = [];
  };

  const cancel = () => {
    resetForm();
    open = false;
  };

  const validate = (): boolean => {
    if (!selectedClient) {
      toast.error("Seleccione un cliente.");
      return false;
    }
    if (!details.length) {
      toast.error("Agregue al menos un producto.");
      return false;
    }
    return true;
  };

  const submit = async () => {
    if (!validate()) return;

    const sale: Sale = {
      id: crypto.randomUUID(),
      clientId: selectedClient!.id,
      clientName: selectedClient!.firstnames,
      products: details,
      total: totalAmount,
      registeredAt: new Date(),
      updatedAt: new Date(),
    };

    try {
      await saleService.save(sale);
      toast.success("Venta registrada correctamente.");
      dispatch("saved");
      open = false;
      resetForm();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Error al guardar la venta.",
      );
    }
  };
</script>

<BaseModal bind:open>
  <div class="flex flex-col gap-6 w-full">
    <!-- Header Personalizado -->
    <div
      class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 border-b border-gray-100 pb-5"
    >
      <div
        class="shrink-0 flex self-center sm:self-auto h-16 w-16 items-center justify-center rounded-full bg-linear-to-tr from-violet-500 to-fuchsia-500 text-white shadow-md ring-4 ring-violet-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <div
        class="flex flex-col items-center sm:items-start text-center sm:text-left gap-1.5 w-full min-w-0"
      >
        <h2 class="text-xl font-bold text-gray-900 leading-tight">
          Registrar Venta
        </h2>
        <p class="text-xs font-semibold text-gray-400">
          Añade una nueva transacción al sistema
        </p>
      </div>
    </div>

    <!-- Formulario -->
    <form class="flex flex-col gap-5" on:submit|preventDefault={submit}>
      <!-- CLIENTE -->
      <div class="flex flex-col gap-1.5 relative">
        <label
          for="client"
          class="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center sm:text-left"
        >
          Cliente <span class="text-red-400">*</span>
        </label>

        <input
          id="client"
          type="text"
          bind:value={clientQuery}
          placeholder={isLoading
            ? "Cargando clientes..."
            : clients.length === 0
              ? "No hay clientes registrados"
              : "Buscar cliente..."}
          disabled={isLoading || clients.length === 0}
          autocomplete="off"
          class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium
                 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                 focus:outline-none focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500 focus:bg-white"
          on:focus={() => (isClientDropdownOpen = true)}
          on:blur={() => setTimeout(() => (isClientDropdownOpen = false), 200)}
        />

        {#if isClientDropdownOpen && !selectedClient && filteredClients.length}
          <div
            class="absolute top-[105%] w-full bg-white border border-gray-100 rounded-xl shadow-lg z-20 max-h-48 overflow-y-auto"
          >
            {#each filteredClients as client}
              <button
                type="button"
                class="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors border-b border-gray-50 last:border-0"
                on:click={() => selectClient(client)}
              >
                {client.firstnames}
                {client.lastnames || ""}
              </button>
            {/each}
          </div>
        {/if}
      </div>

      <div class="flex flex-col gap-1.5">
        <label
          for="product"
          class="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center sm:text-left"
        >
          Productos a vender <span class="text-red-400">*</span>
        </label>

        <!-- PRODUCTO + CANTIDAD -->
        <div class="flex flex-col sm:flex-row gap-3">
          <div class="relative flex-1">
            <input
              type="text"
              bind:value={productQuery}
              placeholder={isLoading
                ? "Cargando productos..."
                : products.length === 0
                  ? "No hay productos registrados"
                  : "Buscar producto..."}
              disabled={isLoading || products.length === 0}
              autocomplete="off"
              class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium
                     transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                     focus:outline-none focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500 focus:bg-white"
              on:focus={() => (isProductDropdownOpen = true)}
              on:blur={() =>
                setTimeout(() => (isProductDropdownOpen = false), 200)}
            />

            {#if isProductDropdownOpen && !selectedProduct && filteredProducts.length}
              <div
                class="absolute top-[105%] w-full bg-white border border-gray-100 rounded-xl shadow-lg z-20 max-h-48 overflow-y-auto"
              >
                {#each filteredProducts as product}
                  <button
                    type="button"
                    class="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors border-b border-gray-50 last:border-0"
                    on:click={() => selectProduct(product)}
                  >
                    {product.name}
                  </button>
                {/each}
              </div>
            {/if}
          </div>

          <div class="flex gap-3">
            <input
              type="number"
              min="1"
              bind:value={quantity}
              placeholder="Cant."
              class="w-24 sm:w-28 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-mono font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium placeholder:font-sans
                     transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500 focus:bg-white"
            />

            <button
              type="button"
              aria-label="add-sale"
              class="shrink-0 flex items-center justify-center px-4 py-3.5 rounded-xl bg-violet-50 text-violet-600 hover:bg-violet-100 font-bold tracking-wide transition-all active:scale-95"
              on:click={addProduct}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- DETALLES -->
      {#if details.length}
        <div
          class="border border-gray-200 rounded-xl overflow-hidden bg-gray-50/50 mt-1"
        >
          {#each details as d}
            <div
              class="flex items-center justify-between px-4 py-3 text-sm border-b border-gray-100"
            >
              <span class="font-medium text-gray-700 truncate"
                >{d.productName}
                <span class="text-xs text-gray-400 ml-1">x{d.quantity}</span
                ></span
              >
              <span class="font-mono font-bold text-gray-900"
                >S/. {d.subtotal.toFixed(2)}</span
              >
            </div>
          {/each}

          <div
            class="flex items-center justify-between px-4 py-3.5 bg-violet-50 border-t border-violet-100"
          >
            <span
              class="font-bold text-violet-900 uppercase tracking-wider text-[11px]"
              >Total a Pagar</span
            >
            <span class="font-mono font-bold text-violet-700 text-lg"
              >S/. {totalAmount.toFixed(2)}</span
            >
          </div>
        </div>
      {/if}

      <!-- BOTONES -->
      <div class="flex flex-col sm:flex-row justify-end gap-3 mt-4">
        <button
          type="button"
          class="w-full sm:w-auto px-5 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide cursor-pointer rounded-xl text-gray-500 bg-gray-100 hover:bg-gray-200 transition-all duration-300 active:scale-95"
          on:click={cancel}
        >
          Cancelar
        </button>

        <button
          type="submit"
          class="w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide cursor-pointer rounded-xl bg-violet-600 text-white shadow-md shadow-violet-600/20
                 transition-all duration-300 hover:bg-violet-500 hover:-translate-y-0.5 active:scale-95 active:shadow-sm"
        >
          Confirmar venta
        </button>
      </div>
    </form>
  </div>
</BaseModal>
