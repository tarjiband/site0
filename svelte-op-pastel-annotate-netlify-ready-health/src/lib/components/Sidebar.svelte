<script>
  export let open = false;
  const items = [
    { label: 'Dashboard', href: '/' },
    { label: 'Library', href: '/library' },
    { label: 'Settings', href: '/settings' }
  ];
</script>

<aside class:open class="fixed inset-y-0 left-0 w-72 -translate-x-full md:translate-x-0 md:relative z-30 transition-transform duration-300">
  <div class="h-full flex flex-col p-4 md:pl-6">
    <div class="panel p-4 bg-gradient-to-br from-pink-100/70 via-purple-100/70 to-blue-100/70">
      <div class="text-xs uppercase tracking-widest text-slate-600">Menu</div>
    </div>
    <nav class="mt-4 space-y-2">
      {#each items as item}
        <a href={item.href} class="block card px-4 py-3 hover:bg-white">
          {item.label}
        </a>
      {/each}
    </nav>
    <div class="mt-auto text-xs opacity-60 px-2">© {new Date().getFullYear()}</div>
  </div>
</aside>

<style>
  aside { width: 18rem; }
  .open { transform: translateX(0); }
  @media (min-width: 768px) {
    aside { transform: none !important; }
  }
</style>
