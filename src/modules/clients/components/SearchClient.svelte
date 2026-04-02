<script lang="ts">
  import { toast } from "svelte-sonner";
  import type { Client } from "../models/client.model";
  import { clientService } from "../services/client.service";
  import ClientModal from "./ClientModal.svelte";

  let search = "";
  let openClientModal = false;
  let selectedClient: Client | null = null;

  async function handleSearch() {
    if (!search.trim()) {
      toast.warning(
        "Debe ingresar al menos tres letras para buscar un cliente.",
      );
      return;
    }

    const client = await clientService.getByName(search);

    if (client) {
      search = "";
      selectedClient = client;
      openClientModal = true;
    }
  }
</script>

<div class="flex flex-col sm:flex-row gap-3 w-full">
  <input
    id="search-product"
    type="text"
    bind:value={search}
    placeholder="Buscar cliente por nombres..."
    class="w-full rounded-xl border border-gray-300 bg-white
           px-4 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition-all
           focus:border-black focus:ring-2 focus:ring-black/10
           placeholder:text-gray-400"
    on:keydown={(e) => e.key === "Enter" && handleSearch()}
  />

  <button
    on:click={handleSearch}
    class="w-full sm:w-auto rounded-xl cursor-pointer
           bg-slate-900 px-5 py-2.5 text-sm font-medium text-white
           transition-all duration-300 hover:bg-gray-800 active:scale-[0.98]"
  >
    Obtener información
  </button>
</div>

<ClientModal bind:open={openClientModal} client={selectedClient} />
