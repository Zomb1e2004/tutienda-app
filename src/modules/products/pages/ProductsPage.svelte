<script lang="ts">
  import FormatPage from "../../../shared/components/FormatPage.svelte";
  import ProductHeader from "../components/ProductHeader.svelte";
  import ProductMetrics from "../components/ProductMetrics.svelte";
  import ProductsTable from "../components/ProductsTable.svelte";
  import SearchProduct from "../components/SearchProduct.svelte";

  import type { Product } from "../models/product.model";
  import { productService } from "../services/product.service";

  import { onMount } from "svelte";

  let allProducts: Product[] = [];
  let lowStockProducts: Product[] = [];
  let topProfitableProducts: Product[] = [];
  let unpopularProducts: Product[] = [];
  let popularProducts: Product[] = [];

  async function loadProducts() {
    allProducts = await productService.getAll();
  }

  async function loadLowStockProducts() {
    lowStockProducts = await productService.allWithLowStock();
  }

  async function loadTopProfitableProducts() {
    topProfitableProducts = await productService.topProfitableProducts();
  }

  async function loadUnpopularProducts() {
    unpopularProducts = await productService.unpopularProducts();
  }

  async function loadPopularProducts() {
    popularProducts = await productService.popularProducts();
  }

  onMount(() =>
    Promise.all([
      loadProducts(),
      loadLowStockProducts(),
      loadTopProfitableProducts(),
      loadUnpopularProducts(),
      loadPopularProducts(),
    ]),
  );
</script>

<FormatPage>
  <div class="flex flex-col gap-4 bg-white">
    <ProductHeader
      on:saved={() => {
        loadProducts();
        loadLowStockProducts();
        loadTopProfitableProducts();
        loadUnpopularProducts();
        loadPopularProducts();
      }}
    />
    <SearchProduct />

    <ProductsTable {allProducts} />

    <ProductMetrics
      {lowStockProducts}
      {topProfitableProducts}
      {unpopularProducts}
      {popularProducts}
      on:saved={loadProducts}
    />
  </div>
</FormatPage>
