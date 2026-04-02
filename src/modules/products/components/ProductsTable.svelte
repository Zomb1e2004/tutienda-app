<script lang="ts">
  import BaseTable from "../../../shared/components/BaseTable.svelte";
  import type { ColumnDef } from "../../../shared/components/BaseTable.svelte";
  import type { Product } from "../models/product.model";
  import { formatDate } from "../../../shared/utils/formatDateUtil";
  import ProductModal from "./ProductModal.svelte";

  export let allProducts: Product[] = [];

  let selectedProduct: Product | null = null;
  let isModalOpen = false;

  function handleRowClick(event: CustomEvent<Product>) {
    selectedProduct = event.detail;
    isModalOpen = true;
  }

  const columns: ColumnDef<Product>[] = [
    {
      key: "name",
      label: "Nombre del producto",
      align: "left",
      getValue: (p) => p.name.toLowerCase(),
      renderCell: (p) =>
        `<span class="font-semibold text-gray-800">${p.name}</span>`,
    },
    {
      key: "price",
      label: "Precio de compra actual",
      align: "center",
      getValue: (p) => p.salePrice,
      renderCell: (p) =>
        `<span class="font-semibold text-gray-700">S/. ${p.purchasePrice.toFixed(2)}</span>`,
    },
    {
      key: "price",
      label: "Precio de venta actual",
      align: "center",
      getValue: (p) => p.salePrice,
      renderCell: (p) =>
        `<span class="font-semibold text-gray-700">S/. ${p.salePrice.toFixed(2)}</span>`,
    },

    {
      key: "totalSales",
      label: "Ventas totales",
      align: "center",
      getValue: (p) => p.totalSales ?? 0,
      renderCell: (p) =>
        `<span class="font-semibold text-gray-700">${p.totalSales ?? 0}</span>`,
    },
    {
      key: "revenue",
      label: "Ingresos totales",
      align: "center",
      getValue: (p) => (p.totalSales ?? 0) * p.salePrice,
      renderCell: (p) =>
        `<span class="font-semibold text-gray-700">S/. ${((p.totalSales ?? 0) * p.salePrice).toFixed(2)}</span>`,
    },
    {
      key: "stock",
      label: "Stock disponible",
      align: "center",
      getValue: (p) => p.stock,
      renderCell: (p) =>
        `<span class="inline-flex justify-center items-center w-20 gap-1 px-2.5 py-1 rounded-md border font-semibold text-xs
      ${
        p.stock <= 5
          ? "bg-red-50 border-red-300 text-red-700"
          : "bg-emerald-50 border-emerald-300 text-emerald-700"
      }">
        ${p.stock}<span class="${
          p.stock <= 5 ? "text-red-700" : "text-emerald-700"
        }">uds.</span>
     </span>`,
    },
    {
      key: "registeredAt",
      label: "Fecha de registro",
      align: "center",
      getValue: (p) => p.registeredAt,
      renderCell: (p) =>
        `<span class="font-mono text-gray-700">${formatDate(
          p.registeredAt,
        )}</span>`,
    },
    {
      key: "updatedAt",
      label: "Última actualización",
      align: "center",
      getValue: (p) => p.updatedAt,
      renderCell: (p) =>
        `<span class="font-mono text-gray-700">${formatDate(
          p.updatedAt,
        )}</span>`,
    },
    {
      key: "status",
      label: "Estado",
      align: "center",
      getValue: (p) => (p.status ? 1 : 0),
      renderCell: (p) =>
        p.status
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
  rows={allProducts}
  pageSize={5}
  rowKey="name"
  tableName="productos"
  tableDescription="
    Aquí puedes visualizar todos los productos registrados en el sistema,
    consultar su información principal como precio, stock y estado, y llevar un
    mejor control del inventario disponible."
  emptyIcon="📦"
  emptyMessage="No hay productos registrados."
  cursorType="pointer"
  on:rowClick={handleRowClick}
/>

<ProductModal bind:open={isModalOpen} product={selectedProduct} />
