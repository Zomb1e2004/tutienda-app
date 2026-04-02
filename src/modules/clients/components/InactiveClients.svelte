<script lang="ts">
  import type { Client } from "../models/client.model";
  import { createEventDispatcher } from "svelte";
  import { clientService } from "../services/client.service";
  import ClientsSection from "./ClientsSection.svelte";

  const dispatch = createEventDispatcher();

  export let inactiveClients: Client[] = [];

  let loadingId: string | null = null;

  async function toggleStatus(client: Client) {
    loadingId = client.id;

    try {
      await clientService.update(client.id, {
        status: !client.status,
      });

      dispatch("updated");
    } catch (error) {
      console.error("Error al actualizar el cliente:", error);
    } finally {
      loadingId = null;
    }
  }
</script>

<ClientsSection
  title="Clientes inhabilitados"
  description="Clientes que han sido inhabilitados manualmente dentro del sistema. Desde aquí puedes visualizarlos y gestionar su posible reactivación."
  clients={inactiveClients}
  emptyIcon="😮‍💨"
  emptyTitle="No hay clientes inhabilitados"
  emptyDescription="Actualmente no existen clientes inhabilitados."
  statusColor="red"
  pageSize={1}
  on:updated={() => dispatch("updated")}
  showTotalPurchases={false}
/>
