/* The four things to play with: the bill, the family, the designs and the encryption. Nothing is loaded or sent. */
{
  const $ = id => document.getElementById(id);
  const rupees = n => '₹' + Math.round(n).toLocaleString('en-IN');

  /* ---- Split a bill ---- */
  const people = ['You', 'Meera', 'Kabir', 'Zoya'];
  const items = [
    { name: 'Lobster', price: 1800, who: [1] },
    { name: 'Garlic naan', price: 240, who: [0, 1, 2, 3] },
    { name: 'Prawn curry', price: 760, who: [0, 2] },
    { name: 'Lemon sodas', price: 360, who: [0, 2, 3] },
  ];
  const EXTRA = 0.15;
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };
  const at = (part, r) => {
    const a = part * 2 * Math.PI - Math.PI / 2;
    return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  };
  function cut() {
    const part = people.map((_, p) =>
      items.reduce((sum, i) => sum + (i.who.includes(p) ? (i.price / i.who.length) * (1 + EXTRA) : 0), 0),
    );
    const total = part.reduce((a, b) => a + b, 0);
    let from = 0;
    $('cut').replaceChildren(
      ...part.flatMap((amount, p) => {
        const size = amount / total;
        if (!size) return [];
        const whole = size > 0.999;
        const s = document.createElementNS(NS, whole ? 'circle' : 'path');
        if (whole) s.setAttribute('r', 120);
        else {
          s.setAttribute('d', `M0 0L${at(from, 120)}A120 120 0 ${size > 0.5 ? 1 : 0} 1 ${at(from + size, 120)}Z`);
          // As in the logo, one slice stands out: the largest.
          if (amount === Math.max(...part)) s.setAttribute('transform', `translate(${at(from + size / 2, 10)})`);
        }
        s.setAttribute('class', 'f' + p);
        from += size;
        return [s];
      }),
    );
    $('owes').replaceChildren(
      ...part.map((amount, p) =>
        make('li', {}, make('i', { className: 'g' + p }), p ? `${people[p]} owes you` : 'Your own part', make('b', { textContent: rupees(amount) })),
      ),
    );
    const plain = items.reduce((a, i) => a + i.price, 0);
    $('extra').textContent = rupees(plain * EXTRA);
    $('total').textContent = rupees(plain * (1 + EXTRA));
  }
  $('items').append(
    ...items.map(i => {
      const who = make('div', { className: 'who' });
      who.setAttribute('role', 'group');
      who.setAttribute('aria-label', `Who had the ${i.name.toLowerCase()}`);
      who.append(
        ...people.map((name, p) => {
          const b = make('button', { type: 'button', className: 'p' + p, textContent: name });
          b.setAttribute('aria-pressed', i.who.includes(p));
          b.onclick = () => {
            const has = i.who.includes(p);
            if (has && i.who.length === 1) return; // somebody had it
            i.who = has ? i.who.filter(x => x !== p) : [...i.who, p];
            b.setAttribute('aria-pressed', !has);
            cut();
          };
          return b;
        }),
      );
      return make('div', { className: 'item' }, make('p', {}, make('span', { textContent: i.name }), make('span', { textContent: rupees(i.price) })), who);
    }),
  );
  cut();

  /* ---- A family's month, seen three ways, with the names and the rules of the app ---- */
  const month = [
    { name: 'Rent', price: 32000, ours: true },
    { name: 'Groceries', price: 14500, ours: true },
    { name: 'School fees', price: 9000, ours: true },
    { name: 'Running shoes', price: 3200 },
    { name: 'Cinema', price: 600 },
  ];
  let part = 0.6;
  const views = [
    { name: 'All mine', says: 'What was only for you, and your part of the rest', counts: i => (i.ours ? part : 1) },
    { name: 'Without group', says: 'What was only for you', counts: i => (i.ours ? 0 : 1) },
    { name: 'Whole group', says: 'What the family spent, whoever paid', counts: i => (i.ours ? 1 : 0) },
  ];
  let view = views[0];
  const most = Math.max(...month.map(i => i.price));
  const rows = month.map(i => {
    const bar = make('i', { className: i.ours ? 'ours' : 'own' }), amount = make('b');
    $('rows').append(make('li', {}, make('span', { textContent: i.name }), amount, bar));
    return { i, bar, amount };
  });
  const choices = (id, list, chosen, choose) =>
    $(id).append(
      ...list.map(([name, value]) => {
        const b = make('button', { type: 'button', textContent: name });
        b.setAttribute('aria-pressed', value === chosen);
        b.onclick = () => {
          choose(value);
          for (const o of $(id).children) o.setAttribute('aria-pressed', o === b);
          count();
        };
        return b;
      }),
    );
  function count() {
    let sum = 0;
    for (const { i, bar, amount } of rows) {
      const counted = i.price * view.counts(i);
      sum += counted;
      amount.textContent = counted ? rupees(counted) : 'not counted';
      amount.className = counted ? '' : 'none';
      bar.style.setProperty('--long', counted / most);
    }
    $('spent').replaceChildren(make('b', { textContent: rupees(sum) }), view.says);
  }
  choices('views', views.map(v => [v.name, v]), view, v => (view = v));
  choices('parts', [['Half', 0.5], ['60%', 0.6]], part, p => (part = p));
  count();

  /* ---- Try on a design ---- */
  const looks = [
    {"id": "exfin", "name": "ExFin", "from": "The original", "idea": "Calm cards, with one strong colour for what matters most.", "one": "#004f46", "two": "#fdbf68"},
    {"id": "apple", "name": "Human Interface", "from": "Apple", "idea": "Clear and quiet. Frosted glass, large round corners and soft movement.", "one": "#0050b8", "two": "#8ec5ff"},
    {"id": "material", "name": "Material", "from": "Google", "idea": "Paper and ink. Every surface takes a tint from your colours, and buttons are round.", "one": "#4f378a", "two": "#d0bcff"},
    {"id": "fluent", "name": "Fluent", "from": "Microsoft", "idea": "Light and compact, for getting a lot done on one screen.", "one": "#0f4c81", "two": "#7cc0f5"},
    {"id": "ubuntu", "name": "Yaru and Vanilla", "from": "Canonical, Ubuntu", "idea": "Practical and clear. A strict grid, aubergine and orange, nothing extra.", "one": "#5e2750", "two": "#ff9a6e"},
    {"id": "rams", "name": "Less, but better", "from": "Dieter Rams, Braun", "idea": "Only what is needed. No colour, except where it has a job.", "one": "#22221f", "two": "#f39a3d"},
    {"id": "industrial", "name": "Industrial", "from": "Teenage Engineering, Nothing", "idea": "A machine that shows how it is made. Screws, dotted figures and keys you press.", "one": "#1a1c1e", "two": "#ff7a33"},
    {"id": "craft", "name": "High craft", "from": "Linear and other new tools", "idea": "Fast and exact, with thin lines and the keyboard first. At its best in dark.", "one": "#3a3585", "two": "#aaa6ff"},
    {"id": "swiss", "name": "Swiss", "from": "International Style, 1950s", "idea": "Large type, much space and a strict grid that is not symmetrical.", "one": "#a30d17", "two": "#ffd3cc"},
    {"id": "skeuo", "name": "Skeuomorphic", "from": "Phones around 2010", "idea": "Looks like real things: leather, brushed metal and glossy buttons.", "one": "#4a2a18", "two": "#ecc47a"},
    {"id": "flat", "name": "Flat", "from": "The 2010s", "idea": "Solid bright colours and bold type, without depth.", "one": "#2c3e50", "two": "#f1c40f"},
    {"id": "raw", "name": "Web brutalism", "from": "The early web", "idea": "A page with almost no styling. Links look like links.", "one": "#0000c8", "two": "#ffff66"},
    {"id": "neo", "name": "Neo-brutalism", "from": "Since the mid 2010s", "idea": "Loud and honest. Thick black borders, hard shadows and bold colours.", "one": "#4319b8", "two": "#ffd93d"},
    {"id": "bento", "name": "Bento", "from": "Since 2023", "idea": "Everything in its own round box, fitted together like a lunch box.", "one": "#28306e", "two": "#ffb59e"},
    {"id": "glass", "name": "Glass", "from": "Spatial design, since 2020", "idea": "Clear layers that float over soft, bright colours.", "one": "#3b1d8f", "two": "#7ee0ff"},
    {"id": "garden", "name": "Digital garden", "from": "The independent web", "idea": "A personal notebook with wavy lines, handwriting and a small leaf for a pointer.", "one": "#2f5233", "two": "#f2c879"},
  ];
  const wear = l => {
    $('worn').src = `img/d-${l.id}.webp`;
    $('worn').alt = `ExFin’s home screen in the design ${l.name}`;
    $('lname').textContent = l.name;
    $('lfrom').textContent = l.from;
    $('lidea').textContent = l.idea;
    $('looks').style.setProperty('--one', l.one);
    $('looks').style.setProperty('--two', l.two);
    for (const b of $('picks').children) b.setAttribute('aria-pressed', b.dataset.id === l.id);
  };
  $('picks').append(
    ...looks.map(l => {
      const b = make('button', { type: 'button', textContent: l.name, onclick: () => wear(l) });
      b.dataset.id = l.id;
      return b;
    }),
  );
  wear(looks.find(l => l.id === 'neo'));

  /* ---- Encrypt what is typed ---- */
  let latest = 0;
  const key = crypto.subtle?.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  async function hide() {
    const mine = ++latest;
    if (!key) return void ($('cipher').textContent = 'This works only over a secure connection (https).');
    // Padded to 128 bytes, as in ExFin, so that not even the length can be seen.
    const text = new TextEncoder().encode($('secret').value), padded = new Uint8Array(Math.ceil((text.length + 1) / 128) * 128).fill(32);
    padded.set(text);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const box = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key, padded));
    if (mine === latest) $('cipher').textContent = btoa(String.fromCharCode(...iv, ...box));
  }
  $('secret').addEventListener('input', hide);
  hide();
}
