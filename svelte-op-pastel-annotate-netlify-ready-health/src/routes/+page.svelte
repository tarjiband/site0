<script>
  let q = '';
  const cards = [
    { id: 1, title: 'Welcome', body: 'A soft, pastel SvelteKit + Tailwind v4 base.' },
    { id: 2, title: 'Pastel UI', body: 'Gentle gradients, rounded corners, airy spacing.' },
    { id: 3, title: 'Composable', body: 'Drop in your routes, loaders, and stores.' },
    { id: 4, title: 'Fast', body: 'Vite dev server, Svelte compiler, tiny bundles.' },
  ];
  $: filtered = cards.filter(c => (q ? (c.title+c.body).toLowerCase().includes(q.toLowerCase()) : true));
</script>

<section class="space-y-6">
  <div class="flex flex-col sm:flex-row sm:items-end gap-3">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">Dashboard</h1>
    <div class="flex-1"></div>
    <label class="flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/70 border border-white/70">
      <input
        bind:value={q}
        placeholder="Search…"
        class="bg-transparent outline-none placeholder:text-slate-400 w-56"
      />
    </label>
  </div>

  <div class="grid gap-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
    {#each filtered as c}
      <article class="card p-5 hover:bg-white transition-colors bg-gradient-to-br from-pink-50 to-blue-50">
        <h3 class="text-lg font-semibold mb-1">{c.title}</h3>
        <p class="text-sm opacity-80 leading-relaxed">{c.body}</p>
      </article>
    {/each}
  </div>
</section>
