<script lang="ts">
  import BaseList from "../../../shared/components/BaseList.svelte";
  import type { Client } from "../models/client.model";
  import { createEventDispatcher } from "svelte";
  import { clientService } from "../services/client.service";

  export let clients: Client[] = [];
  export let withButton: boolean = false;

  export let statusColor: "auto" | "red" | "green" | "gray" | "yellow" = "auto";

  export let pageSize: number = 10;
  export let showTotalPurchases: boolean = false;

  const dispatch = createEventDispatcher();

  let loadingId: string | null = null;
  let currentPage = 1;

  const statusStyles = {
    red: "bg-red-100 text-red-600",
    green: "bg-green-100 text-green-600",
    gray: "bg-gray-100 text-gray-600",
    yellow: "bg-yellow-100 text-yellow-700",
  };

  function getStatusStyle(client: Client) {
    if (statusColor === "auto") {
      return client.status ? statusStyles.green : statusStyles.red;
    }
    return statusStyles[statusColor];
  }

  $: totalPages = Math.max(1, Math.ceil(clients.length / pageSize));

  $: paginatedClients = clients.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  function prevPage() {
    if (currentPage > 1) currentPage--;
  }

  function nextPage() {
    if (currentPage < totalPages) currentPage++;
  }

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

<BaseList
  items={paginatedClients}
  totalItems={clients.length}
  itemsName={"cliente"}
  {currentPage}
  {totalPages}
  {prevPage}
  {nextPage}
>
  <svelte:fragment slot="item" let:item>
    <!-- INFO -->
    <div class="flex flex-col min-w-0">
      <span class="font-medium text-gray-900 wrap-break-word">
        {item.firstnames}
        {item.lastnames}
      </span>

      <span class="text-xs text-gray-500 break-all">
        ID: {item.id}
      </span>

      {#if showTotalPurchases}
        <span class="text-xs font-medium text-gray-600 mt-0.5">
          Compras totales: {item.totalPurchases}
        </span>
      {/if}
    </div>

    <!-- ACTIONS -->
    <div
      class="flex flex-col xs:flex-row
             items-stretch sm:items-center
             gap-2 w-full sm:w-auto"
    >
      <span
        class={`text-center inline-flex justify-center
                text-xs font-medium px-2 py-1 rounded-md
                ${getStatusStyle(item)}`}
      >
        {item.status ? "Activo" : "Inhabilitado"}
      </span>

      {#if withButton}
        <button
          class="w-full sm:w-auto rounded-lg cursor-pointer
                 border border-gray-300 bg-white
                 hover:bg-gray-100
                 text-sm font-medium text-gray-700
                 px-3 py-2 transition-colors
                 disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={loadingId === item.id}
          on:click={() => toggleStatus(item)}
        >
          {loadingId === item.id
            ? "Procesando..."
            : item.status
              ? "Inhabilitar"
              : "Reactivar"}
        </button>
      {/if}
    </div>
  </svelte:fragment>
</BaseList>
