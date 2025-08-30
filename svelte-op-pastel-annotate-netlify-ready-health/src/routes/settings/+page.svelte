<script>
  let name = '';
  let locale = 'fa-IR';
  let theme = 'system';
  function save() { alert('Saved! (demo)'); }
</script>

<section class="space-y-8 p-4 sm:p-8 pastel-bg rounded-3xl shadow-inner">
  <h1 class="text-3xl font-bold text-purple-700">Settings</h1>

  <div class="space-y-6">
    <div class="grid gap-6 sm:grid-cols-2">
      <label class="space-y-2">
        <div class="text-sm text-purple-600 font-medium">Display name</div>
        <input bind:value={name} class="input placeholder:text-purple-300" placeholder="Your name"/>
      </label>
      <label class="space-y-2">
        <div class="text-sm text-purple-600 font-medium">Locale</div>
        <select bind:value={locale} class="input">
          <option value="fa-IR">fa-IR</option>
          <option value="en-US">en-US</option>
        </select>
      </label>
    </div>

    <div class="space-y-3">
      <div class="text-sm text-purple-600 font-medium">Theme</div>
      <div class="flex gap-4">
        <label class="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/60 hover:bg-white/80 cursor-pointer">
          <input type="radio" name="theme" value="system" bind:group={theme} />
          <span>System</span>
        </label>
        <label class="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/60 hover:bg-white/80 cursor-pointer">
          <input type="radio" name="theme" value="light" bind:group={theme} />
          <span>Light</span>
        </label>
        <label class="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/60 hover:bg-white/80 cursor-pointer">
          <input type="radio" name="theme" value="dark" bind:group={theme} />
          <span>Dark</span>
        </label>
      </div>
    </div>

    <button class="btn" on:click={save}>Save</button>
  </div>

  <div class="text-xs text-purple-500 pt-4">
    (Demo only) — این صفحه فعلاً بدون backend است.
  </div>
</section>
