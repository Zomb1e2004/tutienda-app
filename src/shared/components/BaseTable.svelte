<script context="module" lang="ts">
  export type SortDir = "asc" | "desc" | "none";

  export type ColumnDef<T> = {
    key: string;
    label: string;
    align?: "left" | "center" | "right";
    getValue?: (row: T) => string | number | boolean | Date;
    renderCell?: (row: T) => string;
  };
</script>

<script lang="ts">
  import { createEventDispatcher } from "svelte";

  export let columns: ColumnDef<any>[] = [];
  export let rows: any[] = [];
  export let rowKey: string = "id";
  export let tableName: string;
  export let tableDescription: string;
  export let emptyMessage: string = "No hay datos registrados.";
  export let emptyIcon: string = "📋";
  export let pageSize: number = 10;
  export let cursorType: "pointer" | "default" = "default";

  let currentPage = 1;
  let sortKey: string | null = null;
  let sortDir: SortDir = "none";

  function cycleSort(key: string) {
    const col = columns.find((c) => c.key === key);
    if (!col?.getValue) return;

    if (sortKey !== key) {
      sortKey = key;
      sortDir = "asc";
    } else if (sortDir === "asc") {
      sortDir = "desc";
    } else {
      sortKey = null;
      sortDir = "none";
    }

    currentPage = 1;
  }

  $: sorted = (() => {
    if (!sortKey || sortDir === "none") return rows;

    const col = columns.find((c) => c.key === sortKey);
    if (!col?.getValue) return rows;

    return [...rows].sort((a, b) => {
      const va = col.getValue!(a);
      const vb = col.getValue!(b);
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  })();

  $: totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  $: currentPage = Math.min(currentPage, totalPages);

  $: paginated = sorted.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  function icon(key: string): string {
    if (sortKey !== key) return "↕";
    if (sortDir === "asc") return "↑";
    if (sortDir === "desc") return "↓";
    return "↕";
  }

  function headerClass(key: string, col: ColumnDef<any>): string {
    if (!col.getValue) return "text-gray-400";
    const active = sortKey === key && sortDir !== "none";
    return active ? "text-indigo-600" : "text-gray-500";
  }

  function cellDefault(row: any, col: ColumnDef<any>): string {
    const val = row[col.key];
    return val !== undefined && val !== null ? String(val) : "—";
  }

  const dispatch = createEventDispatcher<{
    rowClick: any;
  }>();
</script>

<div class="flex flex-col gap-5 w-full h-full">
  <!-- Header -->
  <div
    class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
  >
    <!-- Title + description -->
    <div class="flex flex-col">
      <h2
        class="text-xl sm:text-2xl font-semibold tracking-tight text-gray-900"
      >
        Tabla de {tableName}
      </h2>
      <p class="text-xs sm:text-sm text-gray-500 mt-0.5">
        {tableDescription}
      </p>
    </div>

    <!-- Counter badge -->
    <div
      class="self-start sm:self-auto flex items-center gap-2
             text-xs sm:text-sm font-medium
             text-indigo-700 bg-indigo-50
             px-3 py-1.5 rounded-full
             border border-indigo-100"
    >
      <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
      Mostrando {paginated.length} de {sorted.length}
    </div>
  </div>

  <!-- Table container -->
  <div
    class="w-full rounded-2xl border border-gray-200 shadow bg-white flex flex-col overflow-hidden"
  >
    <!-- Scroll horizontal en móvil -->
    <div class="w-full overflow-x-auto">
      <table class="min-w-180 w-full text-sm border-separate border-spacing-0">
        <!-- THEAD -->
        <thead class="bg-gray-50 border-b border-gray-200">
          <tr>
            {#each columns as col}
              <th
                class="px-4 sm:px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider select-none hover:bg-gray-100 transition-colors {headerClass(
                  col.key,
                  col,
                )}"
                on:click={() => cycleSort(col.key)}
              >
                <div
                  class="flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  {col.label}
                  {#if col.getValue}
                    <span class="text-[10px] opacity-60">{icon(col.key)}</span>
                  {/if}
                </div>
              </th>
            {/each}
          </tr>
        </thead>

        <!-- TBODY -->
        <tbody class="divide-y divide-gray-100 bg-white">
          {#if paginated.length >= 1}
            {#each paginated as row (row[rowKey])}
              <tr 
                class={`hover:bg-gray-50 transition-colors ${cursorType === 'pointer' ? 'cursor-pointer' : 'cursor-default'}`}
                on:click={() => dispatch('rowClick', row)}
              >
                {#each columns as col}
                  <td
                    class="px-4 sm:px-6 py-3 sm:py-4 text-center text-gray-700 whitespace-nowrap"
                  >
                    {#if col.renderCell}
                      {@html col.renderCell(row)}
                    {:else}
                      {cellDefault(row, col)}
                    {/if}
                  </td>
                {/each}
              </tr>
            {/each}
          {:else}
            <tr>
              <td colspan={columns.length} class="px-6 py-14 text-center">
                <div class="text-4xl mb-2 opacity-30">{emptyIcon}</div>
                <p class="text-gray-400 text-sm">{emptyMessage}</p>
              </td>
            </tr>
          {/if}
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="border-t border-gray-200 bg-gray-50">
      <div
        class="flex flex-col sm:flex-row gap-3 sm:gap-0 items-center justify-between px-4 sm:px-6 py-3 text-sm"
      >
        <button
          class="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-900 hover:text-white transition"
          disabled={currentPage === 1}
          on:click={() => currentPage--}
        >
          Anterior
        </button>

        <span class="text-gray-500 font-medium text-center">
          Página {currentPage} de {totalPages}
        </span>

        <button
          class="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-900 hover:text-white transition"
          disabled={currentPage === totalPages}
          on:click={() => currentPage++}
        >
          Siguiente
        </button>
      </div>
    </div>
  </div>
</div>
