<script lang="ts">
  import "./app.css";

  import { Toaster } from "svelte-sonner";
  import Router from "svelte-spa-router";

  import ProductsPage from "./modules/products/pages/ProductsPage.svelte";
  import ClientsPage from "./modules/clients/pages/ClientsPage.svelte";

  import NavBar from "./shared/components/NavBar.svelte";
  import Footer from "./shared/components/Footer.svelte";
  import SalesPage from "./modules/sales/pages/SalesPage.svelte";
  import WelcomeModal from "./shared/components/WelcomeModal.svelte";

  const routes = {
    "/": SalesPage,
    "/products": ProductsPage,
    "/clients": ClientsPage,
    "/sales": SalesPage,
  };
</script>

<div class="min-h-screen flex flex-col">
  <NavBar />

  <main class="flex-1">
    <Router {routes} />
  </main>

  <Footer />
</div>

<Toaster />
<WelcomeModal />
