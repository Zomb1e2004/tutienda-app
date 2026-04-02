<script lang="ts">
  import type { Sale } from "../models/sale.model";

  export let allSales: Sale[] = [];

  const ranges = ["day", "week", "month"] as const;
  type Range = (typeof ranges)[number];
  let range: Range = "day";

  function calculateComparison(sales: Sale[], selectedRange: Range) {
    const now = new Date();
    let currentStart: Date, currentEnd: Date, prevStart: Date, prevEnd: Date;

    const getDayB = (d: Date) => {
      const s = new Date(d); s.setHours(0,0,0,0);
      const e = new Date(s); e.setHours(23,59,59,999);
      return { s, e };
    }
    const getWeekB = (d: Date) => {
      const s = new Date(d); s.setDate(d.getDate() - d.getDay()); s.setHours(0,0,0,0);
      const e = new Date(s); e.setDate(s.getDate() + 6); e.setHours(23,59,59,999);
      return { s, e };
    }
    const getMonthB = (d: Date) => {
      const s = new Date(d.getFullYear(), d.getMonth(), 1);
      const e = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999);
      return { s, e };
    }

    if (selectedRange === "day") {
      ({ s: currentStart, e: currentEnd } = getDayB(now));
      const prev = new Date(now); prev.setDate(now.getDate() - 1);
      ({ s: prevStart, e: prevEnd } = getDayB(prev));
    } else if (selectedRange === "week") {
      ({ s: currentStart, e: currentEnd } = getWeekB(now));
      const prev = new Date(now); prev.setDate(now.getDate() - 7);
      ({ s: prevStart, e: prevEnd } = getWeekB(prev));
    } else {
      ({ s: currentStart, e: currentEnd } = getMonthB(now));
      const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      ({ s: prevStart, e: prevEnd } = getMonthB(prev));
    }

    let currentTotal = 0;
    let prevTotal = 0;

    for (const sale of sales) {
      const time = new Date(sale.registeredAt).getTime();
      if (time >= currentStart.getTime() && time <= currentEnd.getTime()) {
        currentTotal += sale.total;
      }
      if (time >= prevStart.getTime() && time <= prevEnd.getTime()) {
        prevTotal += sale.total;
      }
    }

    const diff = currentTotal - prevTotal;
    const isPositive = diff >= 0;
    const percentage = prevTotal > 0 ? Math.abs((diff / prevTotal) * 100) : (currentTotal > 0 ? 100 : 0);

    return { currentTotal, prevTotal, diff, isPositive, percentage };
  }

  $: comparison = calculateComparison(allSales, range);

  function formatCurrency(value: number) {
    return new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency: "PEN",
    }).format(value);
  }
</script>

<div
  class="w-full h-full bg-white border border-gray-200 rounded-2xl shadow-sm
         p-4 sm:p-6 flex flex-col gap-5 sm:gap-6"
>
  <!-- Header -->
  <div
    class="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3"
  >
    <div>
      <h2 class="text-base sm:text-lg font-semibold text-gray-900">
        Comparación
      </h2>
      <p class="text-xs text-gray-500 mt-1">Acual vs anterior</p>
    </div>

    <!-- Range selector -->
    <div
      class="flex w-full xl:w-auto bg-gray-100 rounded-xl p-1 text-xs sm:text-sm gap-1 overflow-x-auto"
    >
      {#each ranges as r}
        <button
          class="flex-1 xl:flex-none whitespace-nowrap px-3 py-1.5 cursor-pointer rounded-lg font-medium transition-all duration-300"
          class:bg-white={range === r}
          class:shadow-sm={range === r}
          class:text-gray-900={range === r}
          class:text-gray-500={range !== r}
          on:click={() => (range = r)}
        >
          {r === "day" ? "Día" : r === "week" ? "Semana" : "Mes"}
        </button>
      {/each}
    </div>
  </div>

  <!-- Main Info -->
  <div
    class="flex flex-col items-center justify-center py-6 sm:py-8
           bg-gray-50 rounded-xl shadow-inner flex-1 text-center"
  >
    <span class="text-xs sm:text-sm text-gray-500 tracking-wide">
      Actual
    </span>

    <span
      class="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 tabular-nums wrap-break-word"
    >
      {formatCurrency(comparison.currentTotal)}
    </span>
    
    <div class="mt-4 flex items-center gap-2">
      <span class={`text-sm font-semibold px-2.5 py-1 rounded-md ${comparison.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
        {#if comparison.isPositive}
          + {comparison.percentage.toFixed(1)}%
        {:else}
          - {comparison.percentage.toFixed(1)}%
        {/if}
      </span>
      <span class="text-xs text-gray-500">
        vs {formatCurrency(comparison.prevTotal)}
      </span>
    </div>
  </div>

  <!-- Additional Metrics -->
  <div
    class="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 mt-1"
  >
    <div
      class="flex flex-col items-center justify-center bg-gray-50 p-4 rounded-xl shadow-sm text-center"
    >
      <span class="text-xs text-gray-500">Diferencia neta</span>
      <span class={`text-base font-semibold tabular-nums ${comparison.isPositive ? 'text-green-600' : 'text-red-500'}`}>
        {comparison.isPositive ? '+' : '-'} {formatCurrency(Math.abs(comparison.diff))}
      </span>
    </div>

    <div
      class="flex flex-col items-center justify-center bg-gray-50 p-4 rounded-xl shadow-sm text-center"
    >
      <span class="text-xs text-gray-500">Anterior</span>
      <span class="text-base font-semibold text-gray-900 tabular-nums">
        {formatCurrency(comparison.prevTotal)}
      </span>
    </div>
  </div>
</div>
