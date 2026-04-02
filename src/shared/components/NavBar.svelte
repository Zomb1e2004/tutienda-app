<script lang="ts">
  import { link } from "svelte-spa-router";
  import active from "svelte-spa-router/active";
  import { slide } from "svelte/transition";

  let open = false;

  // const goToDashboard = () => {
  //   window.location.hash = "#/dashboard";
  //   open = false;
  // };

  const toggleMenu = () => (open = !open);
  const closeMenu = () => (open = false);
</script>

<nav
  class="sticky top-0 z-50 w-full border-b border-gray-300 bg-white shadow-sm"
>
  <div
    class="mx-auto flex h-16 w-full items-center justify-between px-4 md:px-6"
  >
    <div class="flex items-center gap-3">
      <!-- Theme Toggle Button -->
      <!-- <button
        class="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
        aria-label="Toggle dark mode"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      </button> -->

      <!-- Logo -->
      <button
        // on:click={goToDashboard}
        class="flex items-center gap-1.5 transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        <span
          class="text-lg md:text-[20px] font-semibold text-black tracking-tight"
          >TuTienda :)</span
        >
        <span
          class="text-[10px] font-medium text-gray-400 bg-gray-100/80 px-1.5 py-0.5 rounded-md self-end mb-[3px] border border-gray-100"
          >v0.1.0</span
        >
      </button>
    </div>

    <!-- Desktop Menu -->
    <ul
      class="hidden md:flex items-center gap-6 text-[18px] font-medium text-gray-600"
    >
      <li>
        <a
          href="#/sales"
          use:link
          use:active={{ className: "underline text-black" }}
          class="inline-block transition-all duration-300 hover:text-black hover:scale-105 active:scale-95"
        >
          Ventas
        </a>
      </li>

      <li>
        <a
          href="#/products"
          use:link
          use:active={{ className: "underline text-black" }}
          class="inline-block transition-all duration-300 hover:text-black hover:scale-105 active:scale-95"
        >
          Productos
        </a>
      </li>

      <li>
        <a
          href="#/clients"
          use:link
          use:active={{ className: "underline text-black" }}
          class="inline-block transition-all duration-300 hover:text-black hover:scale-105 active:scale-95"
        >
          Clientes
        </a>
      </li>
    </ul>

    <!-- Mobile Button -->
    <button
      class="md:hidden flex flex-col gap-1 transition-transform duration-300 hover:scale-110 active:scale-90"
      on:click={toggleMenu}
      aria-label="Menu"
    >
      <span class="w-6 h-0.5 bg-black"></span>
      <span class="w-6 h-0.5 bg-black"></span>
      <span class="w-6 h-0.5 bg-black"></span>
    </button>
  </div>

  <!-- Mobile Menu -->
  {#if open}
    <div
      transition:slide={{ duration: 300 }}
      class="md:hidden border-t border-gray-200 bg-white"
    >
      <ul class="flex flex-col px-4 py-3 text-[18px] font-medium text-gray-700">
        <!-- <li class="py-2 transition-all duration-200 hover:translate-x-2">
          <a
            href="#/dashboard"
            use:link
            use:active={{ className: "underline text-black" }}
            on:click={closeMenu}
            class="block w-full transition-colors hover:text-black"
          >
            Inicio
          </a>
        </li> -->

        <li class="py-2 transition-all duration-200 hover:translate-x-2">
          <a
            href="#/sales"
            use:link
            use:active={{ className: "underline text-black" }}
            on:click={closeMenu}
            class="block w-full transition-colors hover:text-black"
          >
            Ventas
          </a>
        </li>

        <li class="py-2 transition-all duration-200 hover:translate-x-2">
          <a
            href="#/products"
            use:link
            use:active={{ className: "underline text-black" }}
            on:click={closeMenu}
            class="block w-full transition-colors hover:text-black"
          >
            Productos
          </a>
        </li>

        <li class="py-2 transition-all duration-200 hover:translate-x-2">
          <a
            href="#/clients"
            use:link
            use:active={{ className: "underline text-black" }}
            on:click={closeMenu}
            class="block w-full transition-colors hover:text-black"
          >
            Clientes
          </a>
        </li>
      </ul>
    </div>
  {/if}
</nav>
