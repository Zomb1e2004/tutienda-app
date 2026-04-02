<script lang="ts">
  import ProductsSection from "./ProductsSection.svelte";
  import type { Product } from "../models/product.model";

  export let inactiveProducts: Product[] = [];
</script>

<ProductsSection
  title="Productos inhabilitados"
  description="Listado de productos que han sido desactivados dentro del sistema. Desde aquí puedes revisarlos, reactivarlos nuevamente o eliminarlos de forma definitiva según la gestión del inventario."
  products={inactiveProducts}
  emptyIcon="📦"
  emptyTitle="No hay productos inhabilitados"
  emptyDescription="Actualmente no existen productos inhabilitados. Cuando desactives algún producto aparecerá listado en esta sección."
  withButtonToggleStatus={true}
  withButtonRemove={true}
/>
