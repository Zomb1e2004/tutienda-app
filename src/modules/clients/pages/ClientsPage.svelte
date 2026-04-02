<script lang="ts">
  import FormatPage from "../../../shared/components/FormatPage.svelte";
  import ClientHeader from "../components/ClientHeader.svelte";
  import ClientMetrics from "../components/ClientMetrics.svelte";
  import ClientsTable from "../components/ClientsTable.svelte";
  import SearchClient from "../components/SearchClient.svelte";

  import type { Client } from "../models/client.model";

  import { clientService } from "../services/client.service";

  import { onMount } from "svelte";

  let allClients: Client[] = [];

  async function loadClients() {
    allClients = await clientService.getAll();
  }

  onMount(() => Promise.all([loadClients()]));
</script>

<FormatPage>
  <div class="flex flex-col gap-4 bg-white">
    <ClientHeader on:saved={loadClients} />
    <SearchClient />

    <ClientsTable {allClients} on:updated={loadClients} />
    <ClientMetrics {allClients} on:updated={loadClients} />
  </div>
</FormatPage>
