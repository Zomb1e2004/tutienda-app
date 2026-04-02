<script lang="ts">
  export let icon: string = "📦";
  export let title: string = "Sin contenido";
  export let description: string = "";
</script>

<div
  class="flex flex-col items-center justify-center gap-3 py-10 text-center border border-dashed border-gray-300 rounded-xl mt-3 w-full h-full px-4"
>
  <div class="text-4xl">
    {icon}
  </div>

  <h3 class="text-lg sm:text-xl font-semibold text-gray-800">
    {title}
  </h3>

  {#if description}
    <p class="text-sm text-gray-500 max-w-sm">
      {description}
    </p>
  {/if}
</div>
