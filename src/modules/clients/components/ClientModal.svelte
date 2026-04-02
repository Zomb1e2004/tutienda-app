<script lang="ts">
  import type { Client } from "../models/client.model";
  import BaseModal from "../../../shared/components/BaseModal.svelte";
  import { formatDate } from "../../../shared/utils/formatDateUtil";

  export let open: boolean = false;
  export let client: Client | null = null;

  $: initials = client
    ? `${client.firstnames.charAt(0)}${
        client.lastnames.trim() ? client.lastnames.trim().charAt(0) : ""
      }`.toUpperCase()
    : "";
</script>

<BaseModal bind:open>
  {#if client}
    <div class="flex flex-col gap-6 w-full">
      <!-- Header / Avatar -->
      <div
        class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 border-b border-gray-100 pb-5"
      >
        <div
          class="shrink-0 flex self-center sm:self-auto h-16 w-16 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-linear-to-tr from-blue-500 to-indigo-600 text-2xl font-bold text-white shadow-md ring-4 ring-blue-50"
        >
          {initials}
        </div>
        <div
          class="flex flex-col items-center sm:items-start text-center sm:text-left gap-1.5 w-full min-w-0"
        >
          <h2
            class="text-lg sm:text-xl font-bold text-gray-900 leading-tight w-full wrap-break-word"
          >
            {client.firstnames}
            {client.lastnames || ""}
          </h2>
          <span
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold {client.status
              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
              : 'bg-red-50 text-red-700 ring-1 ring-red-200'}"
          >
            <span
              class="w-1.5 h-1.5 rounded-full {client.status
                ? 'bg-emerald-500'
                : 'bg-red-500'}"
            ></span>
            {client.status ? "Habilitado" : "Inhabilitado"}
          </span>
        </div>
      </div>

      <!-- Info Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6">
        <!-- Nombres -->
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            Nombres
          </p>
          <p class="text-sm font-semibold text-gray-800 wrap-break-word">
            {client.firstnames}
          </p>
        </div>

        <!-- Apellidos -->
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            Apellidos
          </p>
          <p class="text-sm font-semibold text-gray-800 wrap-break-word">
            {client.lastnames.trim() ? client.lastnames : "Sin apellidos"}
          </p>
        </div>

        <!-- Compras Totales -->
        <div
          class="flex flex-col gap-1 items-center sm:items-start text-center sm:text-left"
        >
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            Total Compras
          </p>
          <div class="flex items-center gap-2 mt-0.5">
            <span
              class="flex h-6 items-center justify-center rounded bg-gray-100 px-2.5 text-sm font-bold text-gray-900 border border-gray-200"
            >
              {client.totalPurchases || 0}
            </span>
          </div>
        </div>

        <!-- Registro -->
        <div class="flex flex-col gap-1 text-center sm:text-left">
          <p
            class="text-[11px] font-bold text-gray-400 uppercase tracking-wider"
          >
            Registrado el
          </p>
          <p class="text-sm font-medium text-gray-600">
            {formatDate(client.registeredAt)}
          </p>
        </div>
      </div>

      <!-- ID Footer (Optional Info) -->
      <div
        class="rounded-lg bg-gray-50 p-4 border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 mt-2"
      >
        <span
          class="text-[11px] uppercase tracking-wider font-bold text-gray-400 text-center sm:text-left"
          >ID Cliente</span
        >
        <span
          class="text-xs font-mono text-gray-600 bg-white ring-1 ring-gray-200 px-2 py-1.5 rounded break-all text-center"
          >{client.id}</span
        >
      </div>

      <!-- Botón -->
      <button
        class="mt-1 w-full cursor-pointer rounded-xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-gray-900/20
               transition-all duration-300 hover:bg-gray-800 hover:-translate-y-0.5 active:scale-95 active:shadow-sm"
        on:click={() => (open = false)}
      >
        Cerrar ventana
      </button>
    </div>
  {/if}
</BaseModal>
