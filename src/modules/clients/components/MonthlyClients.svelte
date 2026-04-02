<script lang="ts">
  import type { Client } from "../models/client.model";
  export let monthlyClients: Client[] = [];
  import ClientsSection from "./ClientsSection.svelte";
</script>

<ClientsSection
  title="Clientes nuevos en este mes"
  description="Clientes habilitados dentro del sistema y disponibles para realizar operaciones y registros con normalidad."
  clients={monthlyClients}
  emptyIcon="👍"
  emptyTitle="No hay clientes nuevos en este mes"
  emptyDescription="Actualmente no existen clientes habilitados. Cuando actives o registres clientes aparecerán listados en esta sección."
  statusColor="auto"
  pageSize={3}
  withButton={false}
/>
