<script lang="ts">
  import NoContent from "./NoContent.svelte";

  export let title: string;
  export let description: string;

  export let items: any[] = [];

  export let emptyIcon: string = "📄";
  export let emptyTitle: string = "No hay contenido";
  export let emptyDescription: string = "Aún no hay elementos para mostrar.";
</script>

<div class="flex flex-col gap-4 sm:gap-5 h-full">
  <div
    class="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 sm:p-5 flex flex-col gap-2 h-full"
  >
    <!-- HEADER -->
    <div class="flex flex-col gap-1 max-w-full">
      <h2 class="text-lg sm:text-xl font-semibold text-gray-900">{title}</h2>
      <p class="text-sm text-gray-500 sm:max-w-3xl">{description}</p>
    </div>

    <!-- CONTENT -->
    {#if items.length === 0}
      <NoContent
        icon={emptyIcon}
        title={emptyTitle}
        description={emptyDescription}
      />
    {:else}
      <slot></slot>
    {/if}
  </div>
</div>
