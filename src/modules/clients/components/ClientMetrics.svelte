<script lang="ts">
  import type { Client } from "../models/client.model";
  import ActiveClients from "./ActiveClients.svelte";
  import InactiveClients from "./InactiveClients.svelte";
  import MonthlyClients from "./MonthlyClients.svelte";
  import TopClients from "./TopClients.svelte";
  import { getClientGroups } from "../../../shared/utils/clientFilters";
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  export let allClients: Client[] = [];

  $: ({ activeClients, inactiveClients, monthlyClients, topClients } =
    getClientGroups(allClients));
</script>

<div class="flex flex-col gap-3 w-full">
  <section class="flex flex-col lg:flex-row gap-3.5">
    <div class="w-full lg:w-[45%]">
      <InactiveClients {inactiveClients} on:updated={() => dispatch("updated")} />
    </div>
    <div class="w-full lg:w-[55%]">
      <ActiveClients {activeClients} on:updated={() => dispatch("updated")} />
    </div>
  </section>

  <section class="flex flex-col lg:flex-row gap-3.5">
    <div class="w-full lg:w-[55%]">
      <MonthlyClients {monthlyClients} />
    </div>
    <div class="w-full lg:w-[45%]">
      <TopClients {topClients} />
    </div>
  </section>
</div>
