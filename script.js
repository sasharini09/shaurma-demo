/* Логика сайта: рисует меню, работает с корзиной и отправляет заказ.
   Само меню и контакты лежат в menu.js */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const rub = (n) => n.toLocaleString("ru-RU");

/* ---------- Картинки блюд (рисуются кодом, без фото) ---------- */
const ART = {
  // Шаурма в гранёном стиле: плоские цвета, острые углы, без градиентов
  wrap(cheese = false) {
    const L = cheese ? ["#f6c63c", "#dfa01a", "#c3860c"] : ["#efcf8f", "#dbae66", "#be8f48"];
    return `
    <svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision">
      <g transform="rotate(-14 100 130)">
        <!-- начинка, торчит над срезом -->
        <polygon points="58,52 66,30 80,44" fill="#4f9a3a"/>
        <polygon points="70,46 84,20 96,40" fill="#6cbf4c"/>
        <polygon points="88,40 98,24 116,28 112,42" fill="#7a3a17"/>
        <polygon points="104,38 120,16 132,34" fill="#9a4d20"/>
        <polygon points="118,36 136,22 142,36" fill="#6cbf4c"/>
        <polygon points="76,46 90,34 98,46" fill="#e2402a"/>
        <polygon points="110,40 124,30 128,40" fill="#e2402a"/>
        <polygon points="94,44 102,32 108,44" fill="#f4efe4"/>
        <!-- лаваш: две грани -->
        <polygon points="56,52 100,42 100,232 62,216 52,152" fill="${L[0]}"/>
        <polygon points="100,42 144,34 148,152 138,216 100,232" fill="${L[1]}"/>
        <!-- загиб лаваша -->
        <polygon points="100,42 144,34 126,104" fill="${L[2]}"/>
        <!-- следы гриля -->
        <polygon points="60,82 98,74 98,80 60,88" fill="${L[2]}"/>
        <polygon points="60,104 98,96 98,102 60,110" fill="${L[2]}"/>
        <polygon points="102,90 132,84 134,90 102,96" fill="${L[2]}" opacity=".8"/>
        ${cheese ? `<polygon points="70,112 80,112 76,132" fill="#ffe27a"/><polygon points="114,106 124,104 118,126" fill="#ffe27a"/>` : ""}
        <!-- фольга -->
        <polygon points="52,148 62,134 72,146 82,130 92,144 100,132 100,232 62,216" fill="#e4e7ec"/>
        <polygon points="100,132 110,142 122,126 132,138 142,124 148,140 138,216 100,232" fill="#b6bdc7"/>
        <polygon points="84,140 92,144 96,226 88,222" fill="#ffffff" opacity=".7"/>
        <!-- наклейка -->
        <polygon points="54,170 100,162 100,186 56,194" fill="#ff5a1f"/>
        <polygon points="100,162 147,154 146,178 100,186" fill="#e0440f"/>
        <text x="100" y="181" transform="rotate(-9 100 176)" text-anchor="middle" font-family="Unbounded, sans-serif" font-size="12" font-weight="800" fill="#fff">ЖАР</text>
      </g>
    </svg>`;
  },
  cheese() { return ART.wrap(true); },
  plate() {
    return `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,70 90,46 160,46 210,70 222,110 180,146 60,146 18,110" fill="#d9cfbf"/>
      <polygon points="56,76 98,58 152,58 194,76 200,104 168,132 72,132 40,104" fill="#f4ecdf"/>
      <g fill="#f2b632"><polygon points="52,86 60,82 74,124 66,128"/><polygon points="68,78 76,76 84,122 76,124"/><polygon points="84,82 92,82 90,124 82,124"/></g>
      <g fill="#d99a12"><polygon points="60,82 64,80 78,122 74,124"/><polygon points="76,76 80,76 88,121 84,122"/></g>
      <polygon points="112,74 132,68 142,86 124,96" fill="#7a3a17"/>
      <polygon points="138,84 160,80 164,100 144,106" fill="#9a4d20"/>
      <polygon points="116,98 136,96 138,116 118,118" fill="#8a4419"/>
      <polygon points="146,108 164,106 162,122 148,122" fill="#7a3a17"/>
      <polygon points="166,74 184,80 172,92" fill="#6cbf4c"/><polygon points="176,90 192,96 178,104" fill="#4f9a3a"/>
      <polygon points="98,112 112,110 110,124 96,124" fill="#e2402a"/>
      <polygon points="172,112 196,110 200,122 176,126" fill="#fbf7ef"/>
    </svg>`;
  },
  fries() {
    return `
    <svg viewBox="0 0 180 200" xmlns="http://www.w3.org/2000/svg">
      <g fill="#f7c948"><polygon points="48,30 60,28 70,110 58,112"/><polygon points="68,14 80,14 82,108 70,108"/><polygon points="88,18 100,20 96,108 84,108"/><polygon points="106,22 118,26 106,110 94,108"/><polygon points="122,36 134,42 116,112 104,110"/></g>
      <g fill="#dc9d17"><polygon points="56,29 60,28 70,110 66,111"/><polygon points="76,14 80,14 82,108 78,108"/><polygon points="96,19 100,20 96,108 92,108"/></g>
      <polygon points="34,84 90,98 90,192 50,190" fill="#ff5a1f"/>
      <polygon points="90,98 146,84 130,190 90,192" fill="#e0440f"/>
      <text x="90" y="158" text-anchor="middle" font-family="Unbounded, sans-serif" font-size="18" font-weight="800" fill="#fff">ЖАР</text>
    </svg>`;
  },
  drink(color = "#7ed957") {
    return `
    <svg viewBox="0 0 160 220" xmlns="http://www.w3.org/2000/svg">
      <polygon points="94,4 102,6 92,62 84,60" fill="#ff5a1f"/>
      <polygon points="36,54 80,54 80,208 48,208" fill="${color}"/>
      <polygon points="80,54 124,54 112,208 80,208" fill="${color}"/>
      <polygon points="80,54 124,54 112,208 80,208" fill="#000" opacity=".15"/>
      <polygon points="44,62 54,62 60,196 54,196" fill="#fff" opacity=".35"/>
      <polygon points="30,42 130,42 128,56 32,56" fill="#f6eee3"/>
      <polygon points="80,42 130,42 128,56 80,56" fill="#d9cfbf"/>
    </svg>`;
  },
  sauce(color = "#f6eee3") {
    return `
    <svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
      <polygon points="24,56 80,56 80,128 38,128" fill="#e9e2d6"/>
      <polygon points="80,56 136,56 122,128 80,128" fill="#cfc6b7"/>
      <polygon points="24,56 50,44 110,44 136,56 110,66 50,66" fill="${color}"/>
      <polygon points="62,48 80,30 98,48 80,56" fill="${color}"/>
      <polygon points="80,30 98,48 80,56" fill="#000" opacity=".12"/>
    </svg>`;
  },
};

const DRINK_COLORS = { ayran: "#f4f1e8", lemonade: "#7ed957", cola: "#4a1f12", tea: "#c46a1d" };
const SAUCE_COLORS = { garlic: "#f6f1e4", "cheese-sauce": "#f7c948", sriracha: "#e2302b" };

function artFor(item) {
  // Если в menu.js у блюда указано photo — показываем фото вместо нарисованной картинки
  if (item.photo) return `<img class="card__photo" src="${item.photo}" alt="${item.name}" loading="lazy">`;
  if (item.art === "drink") return ART.drink(DRINK_COLORS[item.id]);
  if (item.art === "sauce") return ART.sauce(SAUCE_COLORS[item.id]);
  return (ART[item.art] || ART.wrap)();
}

const TAG_TEXT = { hit: "Хит", new: "Новинка", spicy: "🌶 Острое", veg: "🌱 Без мяса" };

/* ---------- Состояние ---------- */
const state = {
  category: "all",
  hideUnavailable: false,
  selectedSize: {},                 // id блюда -> индекс размера
  cart: JSON.parse(localStorage.getItem("cart") || "[]"), // [{key, id, size, qty}]
  mode: "pickup",
};

const findItem = (id) => MENU.find((m) => m.id === id);
const cartKey = (id, size) => `${id}:${size}`;
const saveCart = () => localStorage.setItem("cart", JSON.stringify(state.cart));

/* ---------- Контакты, часы, карта ---------- */
function fillContacts() {
  $$(".js-phone").forEach((el) => (el.textContent = CAFE.phone));
  $$(".js-phone-link").forEach((el) => (el.href = `tel:${CAFE.phoneRaw}`));
  $$(".js-address").forEach((el) => (el.textContent = CAFE.address));
  $$(".js-hours").forEach((el) => (el.textContent = `Каждый день ${CAFE.open}:00–${CAFE.close}:00`));
  $$(".js-delivery-from").forEach((el) => (el.textContent = rub(CAFE.deliveryFrom)));
  $(".js-year").textContent = new Date().getFullYear();
  $(".js-tg").href = `https://t.me/${CAFE.telegram}`;
  $(".js-wa").href = `https://wa.me/${CAFE.whatsapp}`;
  const [lat, lon] = CAFE.coords;
  $(".js-map").src = `https://yandex.ru/map-widget/v1/?ll=${lon},${lat}&z=16&pt=${lon},${lat},pm2rdm`;
  $(".js-route").href = `https://yandex.ru/maps/?rtext=~${lat},${lon}&rtt=auto`;
  // Картинка на первом экране: фото из CAFE.heroPhoto (menu.js) или нарисованная шаурма
  $(".js-hero-art").innerHTML = CAFE.heroPhoto
    ? `<img class="hero__photo" src="${CAFE.heroPhoto}" alt="${CAFE.name}">`
    : ART.wrap(true);
}

function updateStatus() {
  // Время по Москве, чтобы статус был верным для любого посетителя
  const parts = new Intl.DateTimeFormat("ru-RU", { timeZone: "Europe/Moscow", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const h = +parts.find((p) => p.type === "hour").value;
  const m = +parts.find((p) => p.type === "minute").value;
  const now = h + m / 60;
  const open = now >= CAFE.open && now < CAFE.close;
  const el = $(".js-status");
  el.classList.toggle("is-open", open);
  el.classList.toggle("is-closed", !open);
  let text;
  if (open) {
    const left = CAFE.close - now;
    text = left <= 1 ? `Открыто, закрываемся через ${Math.round(left * 60)} мин` : `Сейчас открыто до ${CAFE.close}:00`;
  } else {
    text = `Сейчас закрыто, откроемся в ${CAFE.open}:00`;
  }
  $(".js-status-text").textContent = text;
}

/* ---------- Меню ---------- */
function renderTabs() {
  const tabs = [{ id: "all", title: "Всё меню" }, ...CATEGORIES];
  $(".js-tabs").innerHTML = tabs
    .map((t) => `<button class="tab ${t.id === state.category ? "is-active" : ""}" data-cat="${t.id}">${t.title}</button>`)
    .join("");
}

function qtyInCart(id, size) {
  const row = state.cart.find((r) => r.key === cartKey(id, size));
  return row ? row.qty : 0;
}

function cardHTML(item) {
  const sIdx = state.selectedSize[item.id] ?? 0;
  const size = item.sizes[sIdx];
  const qty = qtyInCart(item.id, sIdx);
  const sizes = item.sizes.length > 1
    ? `<div class="sizes">${item.sizes.map((s, i) => `
        <button class="size ${i === sIdx ? "is-active" : ""}" data-size="${i}" ${item.available ? "" : "disabled"}>
          ${s.label}<small>${s.weight} · ${rub(s.price)} ₽</small>
        </button>`).join("")}</div>`
    : "";
  const action = !item.available
    ? `<button class="add-btn" disabled style="opacity:.5">Нет в наличии</button>`
    : qty > 0
      ? `<div class="qty"><button data-act="minus">−</button><span>${qty}</span><button data-act="plus">+</button></div>`
      : `<button class="add-btn" data-act="plus">В корзину</button>`;
  return `
    <article class="card ${item.available ? "" : "is-out"}" data-id="${item.id}">
      <div class="card__art">
        <div class="card__tags">${item.tags.map((t) => `<span class="tag tag--${t}">${TAG_TEXT[t]}</span>`).join("")}</div>
        ${artFor(item)}
      </div>
      <div class="card__body">
        <h3>${item.name}</h3>
        <p class="card__desc">${item.desc}</p>
        ${sizes}
        <div class="card__foot">
          <div class="card__price">${rub(size.price)} ₽<span class="card__weight">${size.weight}</span></div>
          ${action}
        </div>
      </div>
    </article>`;
}

function renderMenu() {
  const cats = state.category === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.id === state.category);
  let html = "";
  for (const cat of cats) {
    const items = MENU.filter((m) => m.cat === cat.id && (!state.hideUnavailable || m.available));
    if (!items.length) continue;
    if (state.category === "all") html += `<h3 class="menu__cat-title">${cat.title}</h3>`;
    html += items.map(cardHTML).join("");
  }
  $(".js-menu").innerHTML = html;
}

function rerenderCard(id) {
  const old = $(`.card[data-id="${id}"]`);
  if (!old) return;
  const tmp = document.createElement("div");
  tmp.innerHTML = cardHTML(findItem(id)).trim();
  old.replaceWith(tmp.firstChild);
}

/* ---------- Корзина ---------- */
function changeQty(id, size, delta) {
  const key = cartKey(id, size);
  let row = state.cart.find((r) => r.key === key);
  if (!row && delta > 0) state.cart.push((row = { key, id, size, qty: 0 }));
  if (!row) return;
  row.qty += delta;
  if (row.qty <= 0) state.cart = state.cart.filter((r) => r.key !== key);
  saveCart();
  updateCart();
  rerenderCard(id);
  if (delta > 0) {
    const btn = $(".cart-btn");
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
  }
}

function cartTotal() {
  return state.cart.reduce((sum, r) => sum + findItem(r.id).sizes[r.size].price * r.qty, 0);
}

function updateCart() {
  const count = state.cart.reduce((s, r) => s + r.qty, 0);
  const total = cartTotal();
  const countEl = $(".js-cart-count");
  countEl.textContent = count;
  countEl.classList.toggle("is-empty", count === 0);
  $$(".js-cart-total").forEach((el) => (el.textContent = rub(total)));

  const list = $(".js-cart-items");
  if (!state.cart.length) {
    list.innerHTML = `<div class="cart__empty"><span>🫓</span>Корзина пустая.<br>Добавьте что-нибудь вкусное из меню.</div>`;
  } else {
    list.innerHTML = state.cart.map((r) => {
      const item = findItem(r.id);
      const s = item.sizes[r.size];
      return `
        <div class="cart-item" data-id="${r.id}" data-size="${r.size}">
          <div class="cart-item__info"><b>${item.name}</b><small>${s.label}, ${s.weight}</small></div>
          <div class="qty"><button data-act="minus">−</button><span>${r.qty}</span><button data-act="plus">+</button></div>
          <div class="cart-item__price">${rub(s.price * r.qty)} ₽</div>
        </div>`;
    }).join("");
  }

  const hint = $(".js-cart-hint");
  if (state.mode === "delivery" && total > 0 && total < CAFE.deliveryFrom) {
    hint.textContent = `Для доставки добавьте ещё на ${rub(CAFE.deliveryFrom - total)} ₽`;
  } else hint.textContent = "";
  $(".js-cart-form").style.display = state.cart.length ? "" : "none";
  $(".js-clear-cart").hidden = !state.cart.length;
}

function orderText() {
  const lines = state.cart.map((r) => {
    const item = findItem(r.id);
    const s = item.sizes[r.size];
    return `• ${item.name} (${s.label}, ${s.weight}) × ${r.qty} = ${rub(s.price * r.qty)} ₽`;
  });
  const name = $(".js-name").value.trim();
  const addr = $(".js-address-input").value.trim();
  const comment = $(".js-comment").value.trim();
  return [
    `Здравствуйте! Хочу сделать заказ:`,
    ...lines,
    ``,
    `Итого: ${rub(cartTotal())} ₽`,
    state.mode === "delivery" ? `Доставка: ${addr || "адрес уточню"}` : `Самовывоз`,
    name ? `Имя: ${name}` : null,
    comment ? `Комментарий: ${comment}` : null,
  ].filter((l) => l !== null).join("\n");
}

function validateOrder() {
  if (state.mode === "delivery" && cartTotal() < CAFE.deliveryFrom) {
    toast(`Доставка от ${rub(CAFE.deliveryFrom)} ₽`);
    return false;
  }
  if (state.mode === "delivery" && !$(".js-address-input").value.trim()) {
    $(".js-address-input").focus();
    toast("Укажите адрес доставки");
    return false;
  }
  return true;
}

function toast(text) {
  const el = $(".js-toast");
  el.textContent = text;
  el.classList.add("is-show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove("is-show"), 2600);
}

function openCart(open) {
  $(".js-cart").classList.toggle("is-open", open);
  $(".js-overlay").classList.toggle("is-open", open);
  document.body.style.overflow = open ? "hidden" : "";
}

/* ---------- События ---------- */
function bindEvents() {
  $(".js-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    state.category = btn.dataset.cat;
    renderTabs();
    renderMenu();
  });

  $(".js-hide-unavailable").addEventListener("change", (e) => {
    state.hideUnavailable = e.target.checked;
    renderMenu();
  });

  $(".js-menu").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const id = card.dataset.id;
    const sizeBtn = e.target.closest(".size");
    if (sizeBtn) {
      state.selectedSize[id] = +sizeBtn.dataset.size;
      rerenderCard(id);
      return;
    }
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act) changeQty(id, state.selectedSize[id] ?? 0, act === "plus" ? 1 : -1);
    if (act === "plus" && qtyInCart(id, state.selectedSize[id] ?? 0) === 1) toast("Добавлено в корзину");
  });

  $(".js-cart-items").addEventListener("click", (e) => {
    const row = e.target.closest(".cart-item");
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (row && act) changeQty(row.dataset.id, +row.dataset.size, act === "plus" ? 1 : -1);
  });

  $$(".js-open-cart").forEach((b) => b.addEventListener("click", () => openCart(true)));
  $(".js-close-cart").addEventListener("click", () => openCart(false));

  // Кнопка «Очистить»: удаляет всё из корзины
  $(".js-clear-cart").addEventListener("click", () => {
    const ids = state.cart.map((r) => r.id);
    state.cart = [];
    saveCart();
    updateCart();
    ids.forEach(rerenderCard);
    toast("Корзина очищена");
  });
  $(".js-overlay").addEventListener("click", () => openCart(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && openCart(false));

  $(".js-mode").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    state.mode = btn.dataset.mode;
    $$(".js-mode button").forEach((b) => b.classList.toggle("is-active", b === btn));
    $(".js-address-input").hidden = state.mode !== "delivery";
    updateCart();
  });

  $(".js-send-wa").addEventListener("click", () => {
    if (!validateOrder()) return;
    window.open(`https://wa.me/${CAFE.whatsapp}?text=${encodeURIComponent(orderText())}`, "_blank");
  });

  $(".js-send-tg").addEventListener("click", async () => {
    if (!validateOrder()) return;
    try { await navigator.clipboard.writeText(orderText()); } catch {}
    toast("Текст заказа скопирован — вставьте его в чат");
    setTimeout(() => window.open(`https://t.me/${CAFE.telegram}`, "_blank"), 600);
  });

  $(".js-add-combo").addEventListener("click", () => {
    // Комбо лежит в menu.js с категорией "combo" — в меню оно не показывается
    changeQty("combo", 0, 1);
    toast("Комбо добавлено в корзину");
  });
}

/* ---------- Запуск ---------- */
fillContacts();
updateStatus();
setInterval(updateStatus, 60_000);
renderTabs();
renderMenu();
updateCart();
bindEvents();
