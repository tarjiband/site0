<script>
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { annotations, setNote } from '$lib/stores/annotations';

  let name = '';
  $: name = $page.params.name;
  let tokens = [];
  let tooltip = { show: false, x: 0, y: 0, num: null };
  let editor = { open: false, name: '', num: null, value: '' };

  onMount(async () => {
    const res = await fetch('/data/inscriptions.json');
    const data = await res.json();
    tokens = data.filter(it => it.Name === name).sort((a,b)=>a.NUM-b.NUM);
    try { const res = await fetch(`/api/annotations?name=${encodeURIComponent(name)}`); if (res.ok) { const serverNotes = await res.json(); setAllForName(annotations.update, name, serverNotes); } } catch (e) { console.warn('API fetch failed', e); }

    // seed a few demo notes if empty for this name
    const unsubscribe = annotations.subscribe(v => {
      if (!v[name]) {
        const seed = tokens.filter((_,i)=> i % 4 === 0).slice(0, 4);
        seed.forEach(tok => {
          setNote(annotations.update, name, tok.NUM, 'lorem ipsum — یادداشت نمایشی');
        });
      }
    });
    setTimeout(unsubscribe, 0);
  });

  function over(e, num) {
    const r = e.currentTarget.getBoundingClientRect();
    tooltip = { show: true, x: r.left + r.width/2, y: r.top - 8, num };
  }
  const out = () => tooltip = { show: false, x: 0, y: 0, num: null };

  $: noteObj = $annotations?.[name] || {};
  function openEditor(n, num) {
    editor = { open: true, name: n, num, value: noteObj?.[num]?.note || '' };
  }
  async function saveEditor() {
    setNote(annotations.update, editor.name, editor.num, editor.value);
    editor.open = false;
  }
  function clearEditor() { editor.open = false; }
</script>

<a href="/library" class="pill inline-block mb-4">← Back to Library</a>
<h1 class="text-3xl font-semibold mb-4">{name}</h1>

<div class="panel p-5 bg-white/80">
  <div class="leading-loose">
    {#each tokens as t}
      <span
        class="relative cursor-help px-0.5"
        data-num={t.NUM}
        on:mouseenter={(e)=>over(e, t.NUM)}
        on:mouseleave={out}
        on:click={() => openEditor(name, t.NUM)}
        >
        {t.OP}
        {#if noteObj[t.NUM]}
          <span class="ml-0.5 inline-block w-1.5 h-1.5 rounded-full bg-purple-300 align-middle"></span>
        {/if}
      </span>{' '}
    {/each}
  </div>
</div>

{#if tooltip.show}
  <div class="fixed z-50 transform -translate-x-1/2 -translate-y-full pointer-events-none"
       style="left:{tooltip.x}px; top:{tooltip.y}px">
    <div class="rounded-xl px-3 py-2 bg-white/95 border border-purple-100 shadow">
      {noteObj[tooltip.num]?.note || '— بدون توضیح —'}
    </div>
  </div>
{/if}

{#if editor.open}
  <div class="fixed inset-0 z-40 bg-black/20" on:click={clearEditor}></div>
  <aside class="fixed right-0 top-0 bottom-0 w-full max-w-md z-50 bg-white/90 border-l border-white/70 p-5 overflow-y-auto">
    <div class="flex items-center justify-between mb-3">
      <div class="text-sm opacity-70">{editor.name} • NUM {editor.num}</div>
      <button class="pill" on:click={clearEditor}>Close</button>
    </div>
    <textarea bind:value={editor.value} class="input min-h-48" placeholder="یادداشت کوتاه… (lorem ipsum)"></textarea>
    <div class="mt-4 flex gap-2">
      <button class="btn" on:click={saveEditor}>Save</button>
      <button class="pill" on:click={clearEditor}>Cancel</button>
    </div>
    <div class="text-xs opacity-60 mt-4">
      * ذخیره‌سازی لوکال: یادداشت‌ها فقط روی مرورگر خودت ذخیره می‌شن (localStorage). بعداً می‌تونیم Export/Import یا API اضافه کنیم.
    </div>
  </aside>
{/if}
