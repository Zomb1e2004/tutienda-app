<script lang="ts">
  import BaseModal from "../../../shared/components/BaseModal.svelte";
  import type { Client } from "../models/client.model";
  import { toast } from "svelte-sonner";
  import { clientService } from "../services/client.service";
  import { createEventDispatcher } from "svelte";

  export let open: boolean = false;

  const dispatch = createEventDispatcher();

  let firstnames = "";
  let lastnames = "";

  const validate = (): boolean => {
    if (!firstnames.trim()) {
      toast.error("El nombre del cliente es requerido.");
      return false;
    }

    return true;
  };

  const resetForm = () => {
    firstnames = "";
    lastnames = "";
  };

  const cancel = () => {
    resetForm();
    open = false;
  };

  const submit = async () => {
    if (!validate()) return;

    const client: Client = {
      id: crypto.randomUUID(),
      firstnames: firstnames.trim(),
      lastnames: lastnames.trim() ?? "",
      totalPurchases: 0,
      registeredAt: new Date(),
      updatedAt: new Date(),
      status: false,
    };

    try {
      await clientService.save(client);
      toast.success("Cliente agregado correctamente.");

      dispatch("saved");
      open = false;

      resetForm();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Error al guardar el producto.",
      );
    }
  };
</script>

<BaseModal bind:open>
  <div class="flex flex-col gap-6 w-full">
    <!-- Header Personalizado -->
    <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 border-b border-gray-100 pb-5">
      <div class="shrink-0 flex self-center sm:self-auto h-16 w-16 items-center justify-center rounded-full bg-linear-to-tr from-blue-500 to-indigo-600 text-white shadow-md ring-4 ring-blue-50">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      </div>
      <div class="flex flex-col items-center sm:items-start text-center sm:text-left gap-1.5 w-full min-w-0">
        <h2 class="text-xl font-bold text-gray-900 leading-tight">
          Agregar Cliente
        </h2>
        <p class="text-xs font-semibold text-gray-400">
          Registra un nuevo contacto al sistema
        </p>
      </div>
    </div>

    <!-- Formulario -->
    <form class="flex flex-col gap-5" on:submit|preventDefault={submit}>
      <div class="flex flex-col gap-1.5">
        <label
          for="firstnames"
          class="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center sm:text-left"
        >
          Nombres <span class="text-red-400">*</span>
        </label>
        <input
          id="firstnames"
          type="text"
          autocomplete="off"
          bind:value={firstnames}
          placeholder="Ej. Juan Carlos"
          class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium
               transition-all duration-300
               focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white"
        />
      </div>

      <div class="flex flex-col gap-1.5">
        <label
          for="lastnames"
          class="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center sm:text-left flex items-center justify-center sm:justify-start gap-2"
        >
          Apellidos
          <span
            class="normal-case font-semibold text-gray-300 tracking-normal border-l border-gray-200 pl-2"
          >
            Opcional
          </span>
        </label>
        <input
          id="lastnames"
          type="text"
          bind:value={lastnames}
          placeholder="Ej. Pérez Gómez"
          class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium
               transition-all duration-300
               focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white"
        />
      </div>

      <div class="flex flex-col sm:flex-row justify-end gap-3 mt-4">
        <button
          type="button"
          class="w-full sm:w-auto px-5 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide cursor-pointer rounded-xl text-gray-500 bg-gray-100 hover:bg-gray-200 transition-all duration-300 active:scale-95"
          on:click={cancel}
        >
          Cancelar
        </button>

        <button
          type="submit"
          class="w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide cursor-pointer rounded-xl bg-gray-900 text-white shadow-md shadow-gray-900/20
                 transition-all duration-300 hover:bg-gray-800 hover:-translate-y-0.5 active:scale-95 active:shadow-sm"
        >
          Guardar cliente
        </button>
      </div>
    </form>
  </div>
</BaseModal>
