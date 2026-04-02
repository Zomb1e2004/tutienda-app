<script lang="ts">
  import ProductsSection from "./ProductsSection.svelte";
  import type { Product } from "../models/product.model";

  export let lowStockProducts: Product[] = [];
</script>

<ProductsSection
  title="Productos con bajo stock"
  description="Aquí se muestran los productos cuyo stock se encuentra en niveles bajos, permitiéndote identificar rápidamente cuáles requieren reposición para evitar quiebres de inventario y mantener la disponibilidad del catálogo."
  products={lowStockProducts}
  emptyIcon="📦"
  emptyTitle="No hay productos con bajo stock"
  emptyDescription="Todos los productos tienen suficiente inventario por ahora. Cuando algún producto tenga poco stock aparecerá aquí."
  withButtonToggleStatus={false}
  withButtonRemove={false}
/>
