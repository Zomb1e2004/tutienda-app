<script lang="ts">
  import FormatPage from "../../../shared/components/FormatPage.svelte";
  import TotalSales from "../components/TotalSales.svelte";
  import SalesTable from "../components/SalesTable.svelte";
  import SalesGraphics from "../components/SalesGraphics.svelte";
  import ComparisonSales from "../components/ComparisonSales.svelte";
  import AddSale from "../components/AddSale.svelte";
  import RecentSales from "../components/RecentSales.svelte";

  import type { Sale } from "../models/sale.model";
  import { saleService } from "../services/sales.service";

  import { onMount } from "svelte";

  let allSales: Sale[] = [];
  let recentSales: Sale[] = [];
  let openAddSale = false;

  async function loadSales() {
    allSales = await saleService.getAll();

    const now = new Date().getTime();
    const twoHours = 2 * 60 * 60 * 1000;

    recentSales = allSales
      .filter((sale) => now - new Date(sale.registeredAt).getTime() <= twoHours)
      .sort(
        (a, b) =>
          new Date(b.registeredAt).getTime() -
          new Date(a.registeredAt).getTime(),
      )
      .slice(0, 5);
  }

  onMount(() => Promise.all([loadSales()]));
</script>

<FormatPage>
  <div class="flex flex-col gap-4">
    <!-- Top actions -->
    <div class="flex w-full">
      <button
        class="w-full sm:w-auto cursor-pointer px-4 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-700 transition-colors duration-150"
        on:click={() => (openAddSale = true)}
      >
        Agregar venta
      </button>
    </div>

    <!-- Main content -->
    <div class="flex flex-col gap-4 w-full">
      <!-- Table -->
      <div class="w-full min-w-0">
        <SalesTable {allSales} />
      </div>
    </div>

    <!-- Recent + Summary -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 w-full">
      <!-- Recent Sales -->
      <div class="lg:col-span-8 min-w-0">
        <RecentSales
          {recentSales}
          on:updated={loadSales}
          on:saved={loadSales}
        />
      </div>

      <!-- Summary -->
      <div class="lg:col-span-4 min-w-0">
        <TotalSales {allSales} on:updated={loadSales} on:saved={loadSales} />
      </div>
    </div>

    <!-- Graphics -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 w-full min-w-0">
      <div class="lg:col-span-8 min-w-0">
        <SalesGraphics {allSales} />
      </div>
      <div class="lg:col-span-4 min-w-0">
        <ComparisonSales {allSales} />
      </div>
    </div>
  </div>
</FormatPage>

<AddSale bind:open={openAddSale} on:saved={loadSales} />
