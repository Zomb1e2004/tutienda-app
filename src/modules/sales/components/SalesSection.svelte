<script lang="ts">
  import BaseSection from "../../../shared/components/BaseSection.svelte";
  import SalesList from "./SalesList.svelte";
  import type { Sale } from "../models/sale.model";
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  export let title: string;
  export let description: string;

  export let sales: Sale[] = [];
  export let pageSize: number = 10;

  export let withButtonCancel: boolean = false;

  export let emptyIcon: string = "🧾";
  export let emptyTitle: string = "No hay ventas";
  export let emptyDescription: string = "Aún no se han registrado ventas.";
</script>

<BaseSection
  {title}
  {description}
  items={sales}
  {emptyIcon}
  {emptyTitle}
  {emptyDescription}
>
  <SalesList
    {sales}
    {pageSize}
    {withButtonCancel}
    on:updated={() => dispatch("updated")}
  />
</BaseSection>
