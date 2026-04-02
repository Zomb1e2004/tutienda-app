<script lang="ts">
  import type { Client } from "../models/client.model";
  export let topClients: Client[] = [];
  import ClientsSection from "./ClientsSection.svelte";
</script>

<ClientsSection
  title="Top Clientes"
  description="Clientes con más compras y mayor interacción con la tienda."
  clients={topClients}
  emptyIcon="🥇"
  emptyTitle="No hay top clientes"
  emptyDescription="Aún no hay clientes que hayan realizado compras en la tienda."
  statusColor="auto"
  pageSize={3}
  withButton={false}
  showTotalPurchases={true}
/>
