<script lang="ts">
  import BaseModal from "../../../shared/components/BaseModal.svelte";
  import type { Product } from "../models/product.model";
  import { toast } from "svelte-sonner";
  import { productService } from "../services/product.service";
  import { createEventDispatcher } from "svelte";

  export let open: boolean = false;

  const dispatch = createEventDispatcher();

  let name = "";
  let description = "";
  let purchasePrice: number | null = null;
  let salePrice: number | null = null;
  let stock: number | null = null;

  const validate = (): boolean => {
    if (!name.trim()) {
      toast.error("El nombre del producto es requerido.");
      return false;
    }

    if (salePrice === null || isNaN(salePrice)) {
      toast.error("El precio de venta es requerido.");
      return false;
    }

    if (salePrice <= 0) {
      toast.error("El precio de venta debe ser mayor a 0.");
      return false;
    }

    if (purchasePrice === null || isNaN(purchasePrice)) {
      toast.error("El precio de compra es requerido.");
      return false;
    }

    if (purchasePrice <= 0) {
      toast.error("El precio de compra debe ser mayor a 0.");
      return false;
    }

    if (stock === null || isNaN(stock)) {
      toast.error("El stock es requerido.");
      return false;
    }

    if (stock < 0) {
      toast.error("El stock no puede ser negativo.");
      return false;
    }

    return true;
  };

  const resetForm = () => {
    name = "";
    description = "";
    purchasePrice = null;
    salePrice = null;
    stock = null;
  };

  const cancel = () => {
    resetForm();
    open = false;
  };

  const submit = async () => {
    if (!validate()) return;

    const product: Product = {
      id: crypto.randomUUID(),
      name: name.trim(),
      totalSales: 0,
      salePrice: salePrice!,
      purchasePrice: purchasePrice!,
      stock: stock!,
      initialStock: stock!,
      status: true,
      registeredAt: new Date(),
      updatedAt: new Date(),
    };

    try {
      await productService.save(product);
      toast.success("Producto guardado correctamente.");

      dispatch("saved");
      open = false;

      resetForm();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Error al guardar el producto.",
      );
    }
  };
</script>

<BaseModal bind:open>
  <div class="flex flex-col gap-6 w-full">
    <!-- Header Personalizado -->
    <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 border-b border-gray-100 pb-5">
      <div class="shrink-0 flex self-center sm:self-auto h-16 w-16 items-center justify-center rounded-full bg-linear-to-tr from-emerald-400 to-teal-500 text-white shadow-md ring-4 ring-emerald-50">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>
      <div class="flex flex-col items-center sm:items-start text-center sm:text-left gap-1.5 w-full min-w-0">
        <h2 class="text-xl font-bold text-gray-900 leading-tight">
          Agregar Producto
        </h2>
        <p class="text-xs font-semibold text-gray-400">
          Registra un nuevo artículo en tu inventario
        </p>
      </div>
    </div>

    <!-- Formulario -->
    <form class="flex flex-col gap-5 border-none" on:submit|preventDefault={submit}>
      <!-- Name -->
      <div class="flex flex-col gap-1.5">
        <label for="name" class="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center sm:text-left">
          Nombre del producto <span class="text-red-400">*</span>
        </label>
        <input
          id="name"
          type="text"
          bind:value={name}
          placeholder="Ej. Arroz extra"
          autocomplete="off"
          class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium
               transition-all duration-300
               focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white"
        />
      </div>

      <!-- grid metrics -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <!-- Venta -->
        <div class="flex flex-col gap-1.5">
          <label for="salePrice" class="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center sm:text-left">
            Precio de venta <span class="text-red-400">*</span>
          </label>
          <div class="relative">
            <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400 select-none">
              S/.
            </span>
            <input
              id="salePrice"
              type="number"
              step="0.01"
              min="0"
              bind:value={salePrice}
              placeholder="0.00"
              class="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-3.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium font-mono
                   transition-all duration-300
                   focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white"
            />
          </div>
        </div>

        <!-- Compra -->
        <div class="flex flex-col gap-1.5">
          <label for="purchasePrice" class="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center sm:text-left">
            Precio de compra <span class="text-red-400">*</span>
          </label>
          <div class="relative">
            <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400 select-none">
              S/.
            </span>
            <input
              id="purchasePrice"
              type="number"
              step="0.01"
              min="0"
              bind:value={purchasePrice}
              placeholder="0.00"
              class="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-3.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium font-mono
                   transition-all duration-300
                   focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white"
            />
          </div>
        </div>

        <!-- Stock -->
        <div class="flex flex-col gap-1.5 sm:col-span-2">
          <label for="stock" class="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center sm:text-left">
            Stock inicial <span class="text-red-400">*</span>
          </label>
          <div class="relative">
            <input
              id="stock"
              type="number"
              min="0"
              bind:value={stock}
              placeholder="0"
              class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium font-mono
                   transition-all duration-300
                   focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white"
            />
            <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] font-bold uppercase text-gray-400 select-none pointer-events-none">
              uds.
            </span>
          </div>
        </div>
      </div>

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
          class="w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide cursor-pointer rounded-xl bg-gray-900 text-white shadow-md shadow-gray-900/20
                 transition-all duration-300 hover:bg-gray-800 hover:-translate-y-0.5 active:scale-95 active:shadow-sm"
        >
          Guardar producto
        </button>
      </div>
    </form>
  </div>
</BaseModal>
