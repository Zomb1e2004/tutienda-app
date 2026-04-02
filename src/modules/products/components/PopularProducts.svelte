<script lang="ts">
  import type { Product } from "../models/product.model";
  import ProductsSection from "./ProductsSection.svelte";

  export let popularProducts: Product[] = [];
</script>

<ProductsSection
  title="Productos más vendidos"
  description="Productos con mayor rotación dentro del catálogo, permitiéndote identificar cuáles generan más movimiento y requieren reposición frecuente."
  products={popularProducts}
  showStock={false}
  pageSize={3}
  showTotalSales={true}
  emptyIcon="💸"
  emptyTitle="No hay productos vendidos"
  emptyDescription="Aún no se registran ventas en el sistema. Cuando los productos comiencen a venderse, aparecerán aquí los de mayor rotación."
/>
