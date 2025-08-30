<script>
  import { createEventDispatcher } from 'svelte';
  export let title = 'Pastel UI Starter';
  const dispatch = createEventDispatcher();
</script>

<header class="sticky top-0 z-40">
  <div class="backdrop-blur bg-white/60 border-b border-white/70">
    <div class="mx-auto max-w-7xl flex items-center justify-between px-4 h-16">
      <div class="flex items-center gap-3">
        <button
          class="md:hidden pill"
          aria-label="Toggle sidebar"
          on:click={() => dispatch('toggleSidebar')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <div class="font-semibold tracking-tight text-lg">{title}</div>
        <span class="badge hidden sm:inline-block">SvelteKit + Tailwind v4</span>
      </div>

      <nav class="hidden md:flex items-center gap-3 text-sm">
        <a class="pill hover:bg-white/90" href="/">Home</a>
        <a class="pill hover:bg-white/90" href="/library">Library</a>
        <a class="pill hover:bg-white/90" href="/settings">Settings</a>
        
      </nav>
    </div>
  </div>
</header>
