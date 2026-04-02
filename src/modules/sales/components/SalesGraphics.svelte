<script lang="ts">
  import ApexCharts from "apexcharts";
  import { onMount, onDestroy } from "svelte";
  import type { ApexOptions } from "apexcharts";
  import type { Sale } from "../models/sale.model";
  import NoContent from "../../../shared/components/NoContent.svelte";

  export let allSales: Sale[] = [];

  let elLine: HTMLDivElement;
  let lineChart: ApexCharts | null = null;

  function isSameWeek(date: Date) {
    const now = new Date();
    const start = new Date(now);
    start.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(start.getDate() + 7);
    return date >= start && date < end;
  }

  function getWeeklySales(sales: Sale[]) {
    const totals = [0, 0, 0, 0, 0, 0, 0];
    for (const sale of sales) {
      const date = new Date(sale.registeredAt);
      if (!isSameWeek(date)) continue;
      const index = (date.getDay() + 6) % 7;
      totals[index] += sale.total;
    }
    return totals;
  }

  $: weeklyData = getWeeklySales(allSales);
  $: hasWeeklySales = weeklyData.some((v) => v > 0);

  function renderLineChart() {
    if (!elLine || !hasWeeklySales) return;

    const options: ApexOptions = {
      chart: {
        type: "line",
        height: 280,
        toolbar: { show: true },
        zoom: { enabled: false },
        selection: { enabled: false },
        animations: { enabled: true },
      },
      series: [{ name: "Dinero generado", data: weeklyData }],
      xaxis: {
        categories: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
      },
      stroke: { curve: "smooth", width: 3.5 },
      dataLabels: { enabled: true },
      grid: { strokeDashArray: 2 },
      tooltip: { enabled: true },
    };

    if (lineChart) {
      lineChart.updateOptions(options);
    } else {
      lineChart = new ApexCharts(elLine, options);
      lineChart.render();
    }
  }

  function syncCharts() {
    if (!hasWeeklySales && lineChart) {
      lineChart.destroy();
      lineChart = null;
    }

    renderLineChart();
  }

  onMount(() => syncCharts());

  $: {
    weeklyData;
    elLine;
    syncCharts();
  }

  onDestroy(() => {
    lineChart?.destroy();
  });
</script>

<div class="w-full h-full grid grid-cols-1 gap-4">
  <!-- Line chart -->
  <div
    class="bg-white border border-gray-200 rounded-2xl shadow-sm
           p-4 sm:p-6 flex flex-col gap-4 min-w-0"
  >
    <div>
      <h2 class="text-base sm:text-lg font-semibold text-gray-900">
        Resumen Semanal de Ventas
      </h2>
      <p class="text-xs text-gray-500 mt-1">
        Visualiza cómo se comportaron las ventas de lunes a domingo en la última
        semana.
      </p>
    </div>

    {#if hasWeeklySales}
      <div class="w-full h-65 sm:h-70 lg:h-75" bind:this={elLine}></div>
    {:else}
      <NoContent
        icon="❓"
        title="Sin datos"
        description="No hay ventas registradas esta semana."
      />
    {/if}
  </div>
</div>
