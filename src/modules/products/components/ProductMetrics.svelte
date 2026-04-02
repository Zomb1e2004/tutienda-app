<script lang="ts">
  import type { Product } from "../models/product.model";
  // import InactiveProducts from "./InactiveProducts.svelte";
  import LowStockProducts from "./LowStockProducts.svelte";
  import PopularProducts from "./PopularProducts.svelte";
  import UnpopularProducts from "./UnpopularProducts.svelte";
  import TopProfitableProducts from "./TopProfitableProducts.svelte";

  export let lowStockProducts: Product[] = [];
  export let topProfitableProducts: Product[] = [];
  export let unpopularProducts: Product[] = [];
  export let popularProducts: Product[] = [];
</script>

<div class="flex flex-col gap-3 w-full">
  <section
    class="grid grid-cols-1
           md:grid-cols-2
           gap-3.5"
  >
    <PopularProducts {popularProducts} />
    <UnpopularProducts {unpopularProducts} />
  </section>

  <section
    class="grid grid-cols-1
           lg:grid-cols-5
           gap-3.5"
  >
    <div class="lg:col-span-2 min-w-0">
      <LowStockProducts {lowStockProducts} />
    </div>

    <div class="lg:col-span-3 min-w-0">
      <TopProfitableProducts {topProfitableProducts} />
    </div>
  </section>
</div>
