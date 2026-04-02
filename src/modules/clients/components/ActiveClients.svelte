<script lang="ts">
  import type { Client } from "../models/client.model";
  import { createEventDispatcher } from "svelte";
  import ClientsSection from "./ClientsSection.svelte";

  const dispatch = createEventDispatcher();
  export let activeClients: Client[] = [];
</script>

<ClientsSection
  title="Clientes habilitados"
  description="Clientes habilitados dentro del sistema y disponibles para realizar operaciones, registros y procesos comerciales con normalidad."
  clients={activeClients}
  emptyIcon="😨"
  emptyTitle="No hay clientes habilitados"
  emptyDescription="Actualmente no existen clientes habilitados. Cuando actives o registres clientes aparecerán listados en esta sección."
  statusColor="green"
  pageSize={1}
  on:updated={() => dispatch("updated")}
  showTotalPurchases={false}
/>
