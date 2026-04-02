<script lang="ts">
  import type { Sale } from "../models/sale.model";

  export let allSales: Sale[] = [];

  const ranges = ["day", "week", "month"] as const;
  type Range = (typeof ranges)[number];

  let range: Range = "day";

  function sameDay(a: Date, b: Date) {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  function sameWeek(a: Date, b: Date) {
    const start = new Date(b);
    start.setDate(b.getDate() - b.getDay());
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    end.setHours(23, 59, 59, 999);

    return a >= start && a <= end;
  }

  function sameMonth(a: Date, b: Date) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
  }

  function filteredSales(sales: Sale[], range: Range): Sale[] {
    const now = new Date();

    return sales.filter((s) => {
      const date = new Date(s.registeredAt);

      if (range === "day") return sameDay(date, now);
      if (range === "week") return sameWeek(date, now);
      return sameMonth(date, now);
    });
  }

  $: sales = filteredSales(allSales, range);
  $: total = sales.reduce((acc, s) => acc + s.total, 0);
  $: count = sales.length;
  $: average = count ? total / count : 0;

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
    class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
  >
    <div>
      <h2 class="text-base sm:text-lg font-semibold text-gray-900">
        Ganancias totales
      </h2>
      <p class="text-xs text-gray-500 mt-1">Resumen del periodo seleccionado</p>
    </div>

    <!-- Range selector -->
    <div
      class="flex w-full sm:w-auto bg-gray-100 rounded-xl p-1 text-xs sm:text-sm gap-1 overflow-x-auto"
    >
      {#each ranges as r}
        <button
          class="flex-1 sm:flex-none whitespace-nowrap px-3 py-1.5 cursor-pointer rounded-lg font-medium transition-all duration-300"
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

  <!-- Total -->
  <div
    class="flex flex-col items-center justify-center py-6 sm:py-8
           bg-gray-50 rounded-xl shadow-inner flex-1 text-center"
  >
    <span class="text-xs sm:text-sm text-gray-500 tracking-wide">
      Ventas acumuladas
    </span>

    <span
      class="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-600 mt-3 tabular-nums wrap-break-word"
    >
      {formatCurrency(total)}
    </span>
  </div>

  <!-- Metrics -->
  <div
    class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-1"
  >
    <div
      class="flex flex-col items-center justify-center bg-gray-50 p-4 rounded-xl shadow-sm text-center"
    >
      <span class="text-xs text-gray-500">Ventas</span>
      <span class="text-lg font-semibold text-gray-900 tabular-nums">
        {count}
      </span>
    </div>

    <div
      class="flex flex-col items-center justify-center bg-gray-50 p-4 rounded-xl shadow-sm text-center"
    >
      <span class="text-xs text-gray-500">Ticket promedio</span>
      <span
        class="text-lg font-semibold text-gray-900 tabular-nums wrap-break-word"
      >
        {formatCurrency(average)}
      </span>
    </div>

    <div
      class="flex flex-col items-center justify-center bg-gray-50 p-4 rounded-xl shadow-sm text-center sm:col-span-2 lg:col-span-1"
    >
      <span class="text-xs text-gray-500">Productos vendidos</span>
      <span class="text-lg font-semibold text-gray-900 tabular-nums">
        {sales.reduce((a, s) => a + s.products.length, 0)}
      </span>
    </div>
  </div>
</div>
