<script lang="ts">
  import type { Product } from "../models/product.model";
  import ProductsSection from "./ProductsSection.svelte";

  export let unpopularProducts: Product[] = [];
</script>

<ProductsSection
  title="Productos menos vendidos"
  description="Productos con menor nivel de ventas, útiles para detectar baja demanda y evaluar promociones, ajustes de stock o decisiones comerciales."
  products={unpopularProducts}
  emptyIcon="📉"
  emptyTitle="No hay productos con bajas ventas"
  emptyDescription="Aún no hay datos suficientes para identificar productos con baja rotación. Cuando se registren ventas, aparecerán aquí los menos vendidos."
  pageSize={3}
  showStock={false}
  showTotalSales={true}
  withButtonRemove={false}
  withButtonToggleStatus={false}
  activateLabel="Reactivar"
  deactivateLabel="Desactivar"
/>
