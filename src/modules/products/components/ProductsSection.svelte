<script lang="ts">
  import BaseSection from "../../../shared/components/BaseSection.svelte";
  import ProductsList from "./ProductsList.svelte";
  import type { Product } from "../models/product.model";

  export let title: string;
  export let description: string;
  export let products: Product[] = [];

  export let emptyIcon: string;
  export let emptyTitle: string;
  export let emptyDescription: string;

  export let pageSize: number = 4;

  export let showStock: boolean = true;
  export let showTotalSales: boolean = false;
  export let showProfitability: boolean = false;

  export let withButtonRemove: boolean = false;
  export let withButtonToggleStatus: boolean = false;

  export let removeLabel: string = "Eliminar";
  export let activateLabel: string = "Reactivar";
  export let deactivateLabel: string = "Desactivar";
</script>

<BaseSection
  {title}
  {description}
  items={products}
  {emptyIcon}
  {emptyTitle}
  {emptyDescription}
>
  <ProductsList
    {products}
    {pageSize}
    {showStock}
    {showTotalSales}
    {showProfitability}
    {withButtonRemove}
    {withButtonToggleStatus}
    {removeLabel}
    {activateLabel}
    {deactivateLabel}
  />
</BaseSection>
