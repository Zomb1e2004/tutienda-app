<script lang="ts">
  import ProductModal from "./ProductModal.svelte";
  import { toast } from "svelte-sonner";
  import type { Product } from "../models/product.model";
  import { productService } from "../services/product.service";

  let search = "";

  let openProductModal = false;
  let selectedProduct: Product | null = null;

  async function handleSearch() {
    if (!search.trim()) {
      toast.warning(
        "Debe ingresar al menos tres letras para buscar un producto.",
      );
      return;
    }

    const product = await productService.getByName(search);

    if (product) {
      search = "";
      selectedProduct = product;
      openProductModal = true;
    }
  }
</script>

<div class="flex flex-col sm:flex-row gap-3 w-full">
  <input
    id="search-product"
    type="text"
    bind:value={search}
    placeholder="Buscar producto por nombre..."
    class="rounded-xl w-full sm:flex-1 border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900
           shadow-sm outline-none transition-all
           focus:border-black focus:ring-2 focus:ring-black/10
           placeholder:text-gray-400"
    on:keydown={(e) => e.key === "Enter" && handleSearch()}
  />

  <button
    on:click={handleSearch}
    class="w-full sm:w-auto rounded-xl cursor-pointer bg-slate-900 px-4 py-2.5 text-sm font-medium text-white
           transition-all duration-300 hover:bg-gray-800 active:scale-[0.98]"
  >
    Obtener información
  </button>
</div>

<ProductModal bind:open={openProductModal} product={selectedProduct} />
