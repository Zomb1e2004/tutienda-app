<script lang="ts">
  import type { Product } from "../models/product.model";
  import ProductsSection from "./ProductsSection.svelte";

  export let topProfitableProducts: Product[] = [];
</script>

<ProductsSection
  title="Productos más rentables"
  description="Los productos que generan mayor margen de ganancia neta. Permiten identificar qué elementos priorizar en promociones o destaque."
  products={topProfitableProducts}
  showStock={false}
  pageSize={5}
  showTotalSales={false}
  showProfitability={true}
  emptyIcon="💎"
  emptyTitle="Información no disponible"
  emptyDescription="Aún no tienes productos suficientes con un diferencial entre costo y venta registrado."
/>
