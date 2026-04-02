<script lang="ts">
  import BaseSection from "../../../shared/components/BaseSection.svelte";
  import ClientsList from "./ClientsList.svelte";
  import type { Client } from "../models/client.model";
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  export let title: string;
  export let description: string;
  export let clients: Client[] = [];

  export let emptyIcon: string;
  export let emptyTitle: string;
  export let emptyDescription: string;

  export let statusColor: "auto" | "red" | "green" | "gray" | "yellow" = "auto";
  export let pageSize: number = 3;
  export let withButton: boolean = true;
  export let showTotalPurchases: boolean = false;
</script>

<BaseSection
  {title}
  {description}
  items={clients}
  {emptyIcon}
  {emptyTitle}
  {emptyDescription}
>
  <ClientsList
    {clients}
    {withButton}
    {pageSize}
    {statusColor}
    {showTotalPurchases}
    on:updated={() => dispatch("updated")}
  />
</BaseSection>
