<script>
  import '../app.css';
  import Nav from '$lib/components/Nav.svelte';
  import Sidebar from '$lib/components/Sidebar.svelte';
  let sidebarOpen = false;
</script>

<div class="min-h-dvh pastel-bg text-slate-800">
  <Nav on:toggleSidebar={() => (sidebarOpen = !sidebarOpen)} />

  <div class="flex min-h-[calc(100dvh-64px)]">
    <Sidebar bind:open={sidebarOpen} />
    <main class="flex-1 p-6 md:p-10">
      <div class="mx-auto max-w-7xl space-y-6">
        <slot />
      </div>
    </main>
  </div>
</div>
