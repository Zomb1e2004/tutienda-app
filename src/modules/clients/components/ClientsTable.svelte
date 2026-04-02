<script lang="ts">
  import BaseTable from "../../../shared/components/BaseTable.svelte";
  import type { ColumnDef } from "../../../shared/components/BaseTable.svelte";
  import type { Client } from "../models/client.model";
  import { formatDate } from "../../../shared/utils/formatDateUtil";
  import ClientModal from "./ClientModal.svelte";

  export let allClients: Client[] = [];

  let selectedClient: Client | null = null;
  let isModalOpen = false;

  function handleRowClick(event: CustomEvent<Client>) {
    selectedClient = event.detail;
    isModalOpen = true;
  }

  const columns: ColumnDef<Client>[] = [
    {
      key: "firstnames",
      label: "Nombres del cliente",
      align: "left",
      getValue: (p) => p.firstnames.toLowerCase(),
      renderCell: (p) =>
        `<span class="font-semibold text-gray-800">${p.firstnames}</span>`,
    },
    {
      key: "lastnames",
      label: "Apellidos del cliente",
      align: "left",
      getValue: (p) => p.firstnames.toLowerCase(),
      renderCell: (p) =>
        `<span class="font-semibold text-gray-800">${p.lastnames.trim() ? p.lastnames : "Sin apellidos"}</span>`,
    },
    {
      key: "totalPurchases",
      label: "Compras totales",
      align: "center",
      getValue: (p) => p.totalPurchases,
      renderCell: (p) =>
        `<span class="font-semibold text-gray-800">${p.totalPurchases ?? "Sin compras registradas"}</span>`,
    },
    {
      key: "registeredAt",
      label: "Fecha de registro",
      align: "center",
      getValue: (c) => c.registeredAt,
      renderCell: (c) =>
        `<span class="font-mono text-gray-700">${formatDate(
          c.registeredAt,
        )}</span>`,
    },
    {
      key: "updatedAt",
      label: "Última actualización",
      align: "center",
      getValue: (c) => c.updatedAt,
      renderCell: (c) =>
        `<span class="font-mono text-gray-700">${formatDate(
          c.updatedAt,
        )}</span>`,
    },
    {
      key: "status",
      label: "Estado",
      align: "center",
      getValue: (c) => (c.status ? 1 : 0),
      renderCell: (c) =>
        c.status
          ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
               <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Habilitado
             </span>`
          : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
               <span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>Inhabilitado
             </span>`,
    },
  ];
</script>

<BaseTable
  {columns}
  rows={allClients}
  pageSize={5}
  rowKey="firstnames"
  tableName="clientes"
  tableDescription="Visualiza el listado completo de clientes registrados en el sistema, incluyendo sus nombres, apellidos y fechas de registro y actualización para un mejor seguimiento y control de la información."
  emptyIcon="🧘"
  emptyMessage="No hay clientes registrados."
  on:rowClick={handleRowClick}
/>

<ClientModal bind:open={isModalOpen} client={selectedClient} />
