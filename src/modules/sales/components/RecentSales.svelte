<script lang="ts">
  import type { Sale } from "../models/sale.model";
  import SalesSection from "./SalesSection.svelte";
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();
  export let recentSales: Sale[] = [];
</script>

<SalesSection
  title="Ventas recientes"
  description="Listado de las ventas registradas recientemente, permitiendo visualizar rápidamente el cliente y el monto total de cada operación."
  sales={recentSales}
  pageSize={5}
  withButtonCancel={true}
  emptyIcon="🧾"
  emptyTitle="No hay ventas recientes"
  emptyDescription="Las ventas aparecerán aquí una vez que se registren en el sistema."
  on:updated={() => dispatch("updated")}
/>
