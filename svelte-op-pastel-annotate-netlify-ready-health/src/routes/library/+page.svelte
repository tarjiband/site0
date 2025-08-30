<script>
  import { onMount } from 'svelte';
  let grouped = {};
  let names = [];
  let q = '';

  $: filtered = names.filter(n => (q ? n.toLowerCase().includes(q.toLowerCase()) : true));

  onMount(async () => {
    const res = await fetch('/data/inscriptions.json');
    const data = await res.json();
    grouped = data.reduce((acc, it) => {
      (acc[it.Name] = acc[it.Name] || []).push(it);
      return acc;
    }, {});
    names = Object.keys(grouped).sort();
  });
</script>

<h1 class="text-3xl font-semibold mb-4">Library</h1>

<div class="mb-4">
  <input bind:value={q} placeholder="Search by inscription name…" class="input w-80" />
</div>

<div class="grid gap-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
  {#each filtered as name}
    <a href={"/library/" + name} class="card p-5 hover:bg-white transition-colors bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div class="flex items-center justify-between">
        <div class="text-xl font-semibold">{name}</div>
        <span class="badge">{grouped[name]?.length || 0} tokens</span>
      </div>
      <div class="text-sm opacity-80 mt-2">Click to open and annotate.</div>
    </a>
  {/each}
</div>
