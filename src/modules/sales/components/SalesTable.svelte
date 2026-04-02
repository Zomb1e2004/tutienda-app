<script lang="ts">
  import BaseTable from "../../../shared/components/BaseTable.svelte";
  import type { ColumnDef } from "../../../shared/components/BaseTable.svelte";
  import type { Sale } from "../models/sale.model";
  import { formatDate } from "../../../shared/utils/formatDateUtil";

  export let allSales: Sale[] = [];

  const columns: ColumnDef<Sale>[] = [
    {
      key: "clientName",
      label: "Nombres de cliente",
      align: "left",
      getValue: (s) => s.clientName.toLowerCase(),
      renderCell: (s) =>
        `<span class="font-semibold text-gray-800">${s.clientName}</span>`,
    },
    {
      key: "total",
      label: "Monto total",
      align: "left",
      getValue: (s) => s.clientName.toLowerCase(),
      renderCell: (s) =>
        `<span class="font-semibold text-gray-800">S/. ${s.total.toFixed(2)}</span>`,
    },
    {
      key: "registeredAt",
      label: "Fecha de registro",
      align: "center",
      getValue: (s) => s.registeredAt,
      renderCell: (s) =>
        `<span class="font-mono text-gray-700">${formatDate(
          s.registeredAt,
        )}</span>`,
    },
    {
      key: "updatedAt",
      label: "Última actualización",
      align: "center",
      getValue: (s) => s.updatedAt,
      renderCell: (s) =>
        `<span class="font-mono text-gray-700">${formatDate(
          s.updatedAt,
        )}</span>`,
    },
  ];
</script>

<BaseTable
  {columns}
  rows={allSales}
  pageSize={6}
  rowKey="id"
  tableName="ventas"
  cursorType="default"
  tableDescription="Visualiza el listado completo de clientes registrados en el sistema, incluyendo sus nombres, apellidos y fechas de registro y actualización para un mejor seguimiento y control de la información."
  emptyIcon="📉"
  emptyMessage="No hay ventas registradas."
/>
