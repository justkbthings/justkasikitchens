
const meals = [
  {
    slug: 'large-kota-combo',
    name: 'Large Kota Combo',
    seller: "Mama Thandi's Kitchen",
    area: 'Khayelitsha',
    category: 'Kota',
    price: 45,
    oldPrice: null,
    rating: 4.8,
    prep: '20 min',
    pickup: 'Site B Taxi Rank Pickup Point',
    description: 'A loaded quarter loaf packed with chips, polony, cheese, egg, Russian sausage, and spicy kasi sauce.',
    longDescription: 'This township street-food favourite is designed for buyers who want something filling, affordable, and easy to collect on the way home. It is a strong example of local fast food that mainstream platforms often overlook.',
    image: 'images/kota.jpg',
    sellerBlurb: 'Known for loaded kota combos and lunch favourites.',
    special: false,
    pickupOnly: true,
    topRated: true
  },
  {
    slug: 'chicken-feet-pap-salad',
    name: 'Chicken Feet with Pap and Salad',
    seller: 'Gugulethu Grill Spot',
    area: 'Gugulethu',
    category: 'Plate Meals',
    price: 50,
    oldPrice: 60,
    rating: 4.7,
    prep: '25 min',
    pickup: 'NY1 Community Pickup Corner',
    description: 'Chicken feet served with pap, chakalaka, and fresh salad.',
    longDescription: 'This meal reflects a more local and culturally relevant option for the platform. It shows that JustKasiKitchens is built around township food preferences rather than only generic fast food options.',
    image: 'images/chicken-plate.jpg',
    sellerBlurb: 'Specialises in pap meals, chicken feet, and daily local specials.',
    special: true,
    pickupOnly: true,
    topRated: true
  },
  {
    slug: 'beef-stew-rice',
    name: 'Beef Stew with Rice',
    seller: "Mama Thandi's Kitchen",
    area: 'Khayelitsha',
    category: 'Plate Meals',
    price: 70,
    oldPrice: null,
    rating: 4.6,
    prep: '30 min',
    pickup: 'Site B Taxi Rank Pickup Point',
    description: 'Slow-cooked beef stew served with fluffy rice and rich gravy.',
    longDescription: 'A stronger lunch or dinner option for buyers who want a proper cooked meal rather than a snack. This meal helps show that the platform supports full plate meals, not only street-food items.',
    image: 'images/beef-stew.jpg',
    sellerBlurb: 'Known for loaded kota combos and cooked lunch plates.',
    special: false,
    pickupOnly: true,
    topRated: false
  },
  {
    slug: 'braai-pack',
    name: 'Braai Pack',
    seller: 'Langa Lunch Box',
    area: 'Langa',
    category: 'Braai',
    price: 85,
    oldPrice: null,
    rating: 4.9,
    prep: '35 min',
    pickup: 'Langa Station Collection Point',
    description: 'Wors, chicken, pap, and garlic bread for a hearty weekend-ready meal.',
    longDescription: 'The braai pack is aimed at customers who want a fuller grill-style plate. It is priced higher than the quick-bite options, but delivers more value through portion size and protein variety.',
    image: 'images/braai-pack.jpg',
    sellerBlurb: 'Popular for braai favourites and bigger takeaway meals.',
    special: false,
    pickupOnly: true,
    topRated: true
  },
  {
    slug: 'mogodu-monday',
    name: 'Mogodu Monday',
    seller: 'Langa Lunch Box',
    area: 'Langa',
    category: 'Plate Meals',
    price: 48,
    oldPrice: 55,
    rating: 4.7,
    prep: '28 min',
    pickup: 'Langa Station Collection Point',
    description: 'Soft tripe served with pap and spicy gravy as a Monday special.',
    longDescription: 'Mogodu Monday adds a recognisable local dish that makes the marketplace feel more authentic and less generic. It also helps with the specials and under-R50 filters on the browse page.',
    image: 'images/mogodu-monday.jpg',
    sellerBlurb: 'Known for local specials and comfort-food plates.',
    special: true,
    pickupOnly: true,
    topRated: true
  },
  {
    slug: 'vetkoek-mince',
    name: 'Vetkoek and Mince',
    seller: 'Gugulethu Grill Spot',
    area: 'Gugulethu',
    category: 'Street Food',
    price: 35,
    oldPrice: null,
    rating: 4.5,
    prep: '15 min',
    pickup: 'NY1 Community Pickup Corner',
    description: 'Fresh vetkoek stuffed with savoury mince for an affordable quick bite.',
    longDescription: 'This is one of the cheapest items on the platform and works well for users browsing under-budget options. It is simple, recognisable, and easy for a seller to prepare in batches.',
    image: 'images/vetkoek.jpg',
    sellerBlurb: 'Specialises in pap meals, quick bites, and local specials.',
    special: false,
    pickupOnly: true,
    topRated: false
  },
  {
    slug: 'chips-russian',
    name: 'Chips and Russian',
    seller: 'Nyanga Flame Corner',
    area: 'Nyanga',
    category: 'Street Food',
    price: 30,
    oldPrice: null,
    rating: 4.4,
    prep: '10 min',
    pickup: 'Nyanga Terminus Pickup Bay',
    description: 'A simple takeaway favourite with hot chips and a grilled Russian sausage.',
    longDescription: 'This quick meal suits buyers who want a low-cost snack with almost no waiting time. It helps show that the platform supports both full plates and informal fast-food favourites.',
    image: 'images/chips-russian.jpg',
    sellerBlurb: 'Fast local takeaway favourites and flame-grilled snacks.',
    special: false,
    pickupOnly: true,
    topRated: false
  },
  {
    slug: 'malva-pudding',
    name: 'Malva Pudding',
    seller: 'Nyanga Flame Corner',
    area: 'Nyanga',
    category: 'Desserts',
    price: 28,
    oldPrice: 35,
    rating: 4.6,
    prep: '12 min',
    pickup: 'Nyanga Terminus Pickup Bay',
    description: 'Warm malva pudding served with custard for a classic sweet finish.',
    longDescription: 'A dessert option gives the catalogue more variety and shows product grouping beyond just savoury meals. It also helps with specials and under-R50 filtering on the browse page.',
    image: 'images/malva-pudding.jpg',
    sellerBlurb: 'Fast local takeaway favourites and sweet add-ons.',
    special: true,
    pickupOnly: true,
    topRated: false
  },
  {
    slug: 'cooldrink-combo',
    name: '1L Cooldrink Combo',
    seller: 'Nyanga Flame Corner',
    area: 'Nyanga',
    category: 'Drinks',
    price: 22,
    oldPrice: null,
    rating: 4.3,
    prep: '5 min',
    pickup: 'Nyanga Terminus Pickup Bay',
    description: 'A cold 1L drink add-on for customers ordering a bigger meal.',
    longDescription: 'The drinks item helps the platform demonstrate wider product grouping and gives you another clickable product page for the demo if needed.',
    image: 'images/cooldrink.jpg',
    sellerBlurb: 'Fast local takeaway favourites and easy add-ons.',
    special: false,
    pickupOnly: true,
    topRated: false
  }
];

const sellers = [
  { name: "Mama Thandi's Kitchen", area: 'Khayelitsha', description: 'Home-style kota combos and cooked lunch plates.' },
  { name: 'Gugulethu Grill Spot', area: 'Gugulethu', description: 'Chicken feet, quick bites, and daily specials.' },
  { name: 'Langa Lunch Box', area: 'Langa', description: 'Braai favourites and Mogodu Monday plates.' },
  { name: 'Nyanga Flame Corner', area: 'Nyanga', description: 'Street food, drinks, and dessert add-ons.' }
];

const pickupPoints = {
  Khayelitsha: ['Site B Taxi Rank Pickup Point', 'Khayelitsha Mall Pickup Spot'],
  Gugulethu: ['NY1 Community Pickup Corner', 'Gugulethu Main Road Collection Point'],
  Langa: ['Langa Station Collection Point', 'Washington Drive Pickup Spot'],
  Nyanga: ['Nyanga Terminus Pickup Bay', 'Nyanga Junction Pickup Spot']
};

function currency(value) { return `R${value}`; }
function getMeal(slug) { return meals.find(m => m.slug === slug); }
function mealDetailPage(slug) { return `meal-${slug}.html`; }
function getParams() { return new URLSearchParams(window.location.search); }
function getCart() { return JSON.parse(localStorage.getItem('jkk_cart') || '[]'); }
function saveCart(cart) { localStorage.setItem('jkk_cart', JSON.stringify(cart)); setBadgeCounts(); }
function getWishlist() { return JSON.parse(localStorage.getItem('jkk_wishlist') || '[]'); }
function saveWishlist(items) { localStorage.setItem('jkk_wishlist', JSON.stringify(items)); setBadgeCounts(); }

function setBadgeCounts() {
  const cart = getCart();
  const wishlist = getWishlist();
  document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = cart.reduce((a,b) => a + b.qty, 0));
  document.querySelectorAll('[data-wishlist-count]').forEach(el => el.textContent = wishlist.length);
}

function addToCart(slug) {
  const cart = getCart();
  const existing = cart.find(item => item.slug === slug);
  if (existing) existing.qty += 1; else cart.push({ slug, qty: 1 });
  saveCart(cart);
}

function addToWishlist(slug) {
  const list = getWishlist();
  if (!list.includes(slug)) {
    list.push(slug);
    saveWishlist(list);
  }
}

function removeFromWishlist(slug) { saveWishlist(getWishlist().filter(item => item !== slug)); }
function updateCartQty(slug, delta) {
  const cart = getCart().map(item => item.slug === slug ? { ...item, qty: Math.max(0, item.qty + delta) } : item).filter(item => item.qty > 0);
  saveCart(cart);
}
function removeFromCart(slug) { saveCart(getCart().filter(item => item.slug !== slug)); }

function renderHomeFeatured() {
  const grid = document.getElementById('home-featured-grid');
  if (!grid) return;
  const featured = meals.slice(0, 3);
  grid.innerHTML = featured.map(cardMeal).join('');
}

function cardMeal(meal) {
  return `
    <article class="listing-card">
      <div class="card-media">
        <img src="${meal.image}" alt="${meal.name}">
        <div class="card-overlay">
          <span class="meal-pill">${meal.category}</span>
          <a class="wishlist-btn" href="wishlist.html?add=${meal.slug}" aria-label="Save ${meal.name}">♡</a>
        </div>
      </div>
      <div class="card-body">
        <div class="listing-top">
          <div>
            <h3 class="listing-title">${meal.name}</h3>
            <p class="muted"><a class="text-link" href="browse.html?seller=${encodeURIComponent(meal.seller)}">${meal.seller}</a></p>
          </div>
          <span class="vendor-pill">${meal.area}</span>
        </div>
        <p class="muted">${meal.description}</p>
        <div class="meta-row"><span>${meal.prep}</span><span>★ ${meal.rating}</span><span>${meal.pickup}</span></div>
        <div class="price-row">
          <span class="price-main">${currency(meal.price)}</span>
          ${meal.oldPrice ? `<span class="old-price">${currency(meal.oldPrice)}</span>` : `<span class="meal-pill">Pickup</span>`}
        </div>
        <div class="split-actions" style="margin-top:16px;">
          <a class="btn btn-light" href="${mealDetailPage(meal.slug)}">View details</a>
          <a class="btn btn-dark" href="cart.html?add=${meal.slug}">Add to cart</a>
        </div>
      </div>
    </article>`;
}

function populateSellerSelect(selectEl) {
  if (!selectEl) return;
  sellers.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.name;
    opt.textContent = s.name;
    selectEl.appendChild(opt);
  });
}

function renderBrowse() {
  const grid = document.getElementById('meal-grid');
  if (!grid) return;
  const params = getParams();
  const search = (params.get('search') || '').toLowerCase();
  const area = params.get('area') || 'All';
  const category = params.get('category') || 'All Categories';
  const seller = params.get('seller') || 'All Sellers';
  const tag = params.get('tag') || '';

  const areaSelect = document.getElementById('area-select');
  const categorySelect = document.getElementById('category-select');
  const sellerSelect = document.getElementById('seller-select');
  const searchInput = document.getElementById('search-input');

  populateSellerSelect(sellerSelect);
  if (areaSelect) areaSelect.value = area;
  if (categorySelect) categorySelect.value = category;
  if (sellerSelect) sellerSelect.value = seller;
  if (searchInput) searchInput.value = params.get('search') || '';

  let filtered = meals.filter(meal => {
    const haystack = `${meal.name} ${meal.seller} ${meal.description} ${meal.area} ${meal.category}`.toLowerCase();
    const matchesSearch = !search || haystack.includes(search);
    const matchesArea = area === 'All' || meal.area === area;
    const matchesCategory = category === 'All Categories' || meal.category === category;
    const matchesSeller = seller === 'All Sellers' || meal.seller === seller;
    let matchesTag = true;
    if (tag === 'under-50') matchesTag = meal.price < 50;
    if (tag === 'specials') matchesTag = meal.special;
    if (tag === 'top-rated') matchesTag = meal.rating >= 4.7;
    if (tag === 'pickup-only') matchesTag = meal.pickupOnly;
    if (tag === 'nearest-first') matchesTag = true;
    return matchesSearch && matchesArea && matchesCategory && matchesSeller && matchesTag;
  });

  if (tag === 'nearest-first') {
    const areaOrder = ['Khayelitsha','Gugulethu','Langa','Nyanga'];
    filtered.sort((a,b) => areaOrder.indexOf(a.area) - areaOrder.indexOf(b.area));
  }
  if (seller !== 'All Sellers') filtered.sort((a,b) => a.price - b.price);

  const headingParts = [];
  if (area !== 'All') headingParts.push(area);
  if (category !== 'All Categories') headingParts.push(category);
  if (seller !== 'All Sellers') headingParts.push(seller);
  if (tag) headingParts.push(tag.replace('-', ' '));
  const title = document.getElementById('results-title');
  if (title) title.textContent = headingParts.length ? `Showing meals for ${headingParts.join(' • ')}` : 'Showing all available meals';

  grid.innerHTML = filtered.length ? filtered.map(cardMeal).join('') : `
    <div class="empty-state">
      <h3>No meals matched these filters</h3>
      <p>Try another area, category, seller, or price filter.</p>
      <a class="btn btn-dark" href="browse.html">Clear filters</a>
    </div>`;

  document.querySelectorAll('[data-tag]').forEach(link => {
    const linkTag = link.getAttribute('data-tag');
    const active = (linkTag === 'all' && !tag) || linkTag === tag;
    link.classList.toggle('active', active);
    const url = new URL('browse.html', window.location.href);
    if (area !== 'All') url.searchParams.set('area', area);
    if (category !== 'All Categories') url.searchParams.set('category', category);
    if (seller !== 'All Sellers') url.searchParams.set('seller', seller);
    if (search) url.searchParams.set('search', search);
    if (linkTag !== 'all') url.searchParams.set('tag', linkTag);
    link.href = url.pathname + url.search;
  });

  [areaSelect, categorySelect, sellerSelect].filter(Boolean).forEach(ctrl => ctrl.addEventListener('change', applyBrowseFilters));
  if (searchInput) searchInput.addEventListener('input', debounce(applyBrowseFilters, 250));
}

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

function applyBrowseFilters() {
  const url = new URL(window.location.href);
  const area = document.getElementById('area-select')?.value || 'All';
  const category = document.getElementById('category-select')?.value || 'All Categories';
  const seller = document.getElementById('seller-select')?.value || 'All Sellers';
  const search = document.getElementById('search-input')?.value.trim() || '';
  if (area !== 'All') url.searchParams.set('area', area); else url.searchParams.delete('area');
  if (category !== 'All Categories') url.searchParams.set('category', category); else url.searchParams.delete('category');
  if (seller !== 'All Sellers') url.searchParams.set('seller', seller); else url.searchParams.delete('seller');
  if (search) url.searchParams.set('search', search); else url.searchParams.delete('search');
  // keep tag if present
  window.location.href = url.pathname + url.search;
}

function renderProduct() {
  const root = document.getElementById('product-root');
  if (!root) return;
  const slug = document.body?.dataset?.mealSlug || getParams().get('meal') || 'large-kota-combo';
  const meal = getMeal(slug) || meals[0];
  document.title = `JustKasiKitchens | ${meal.name}`;
  const related = meals.filter(item => item.slug !== meal.slug && (item.area === meal.area || item.category === meal.category)).slice(0, 3);
  root.innerHTML = `
    <section class="section section-tight">
      <div class="container product-grid">
        <div class="product-panel">
          <div class="product-gallery">
            <div class="product-main"><img class="product-main-photo" src="${meal.image}" alt="${meal.name}"></div>
            <div class="product-thumbs">
              <div class="product-thumb"><img src="${meal.image}" alt="${meal.name}"></div>
              ${related[0] ? `<div class="product-thumb"><img src="${related[0].image}" alt="${related[0].name}"></div>` : ''}
              ${related[1] ? `<div class="product-thumb"><img src="${related[1].image}" alt="${related[1].name}"></div>` : ''}
            </div>
          </div>
        </div>
        <div class="product-info">
          <p class="eyebrow">Meal details</p>
          <h1 class="product-title">${meal.name}</h1>
          <div class="price-row">
            <span class="product-price">${currency(meal.price)}</span>
            ${meal.oldPrice ? `<span class="old-price">${currency(meal.oldPrice)}</span>` : ''}
            ${meal.special ? `<span class="discount-pill sale">Special</span>` : ''}
          </div>
          <div class="info-stack" style="margin-top:18px;">
            <p class="muted">${meal.description}</p>
            <p class="muted">${meal.longDescription}</p>
            <ul class="info-list">
              <li><strong>Seller:</strong> <a class="text-link" href="browse.html?seller=${encodeURIComponent(meal.seller)}">${meal.seller}</a></li>
              <li><strong>Area:</strong> <a class="text-link" href="browse.html?area=${encodeURIComponent(meal.area)}">${meal.area}</a></li>
              <li><strong>Pickup point:</strong> ${meal.pickup}</li>
              <li><strong>Prep time:</strong> ${meal.prep}</li>
              <li><strong>Rating:</strong> ★ ${meal.rating}</li>
            </ul>
            <div class="split-actions">
              <a class="btn btn-dark" href="cart.html?add=${meal.slug}">Add to cart</a>
              <a class="btn btn-light" href="wishlist.html?add=${meal.slug}">Add to wishlist</a>
              <a class="btn btn-light" href="browse.html?category=${encodeURIComponent(meal.category)}">More in ${meal.category}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0;">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">Related meals</p><h2 class="section-title">More you might <span>like</span></h2></div><a class="text-link" href="browse.html">Back to browse</a></div>
        <div class="listing-grid">${related.map(cardMeal).join('')}</div>
      </div>
    </section>`;
}

function renderCart() {
  const itemsRoot = document.getElementById('cart-items');
  const summaryRoot = document.getElementById('cart-summary');
  if (!itemsRoot || !summaryRoot) return;
  const params = getParams();
  const addSlug = params.get('add');
  if (addSlug && getMeal(addSlug)) addToCart(addSlug);
  const cart = getCart();
  const enriched = cart.map(item => ({...item, meal: getMeal(item.slug)})).filter(item => item.meal);
  if (!enriched.length) {
    itemsRoot.innerHTML = `<div class="empty-state"><h3>Your cart is empty</h3><p>Add a meal from the browse page.</p><a class="btn btn-dark" href="browse.html">Browse meals</a></div>`;
    summaryRoot.innerHTML = `<p class="eyebrow">Order summary</p><h2 class="summary-title">Nothing here yet</h2><p class="muted">Once you add meals, the summary will appear here.</p>`;
    return;
  }
  itemsRoot.innerHTML = enriched.map(({meal, qty}) => `
    <div class="cart-row">
      <div class="cart-thumb"><img src="${meal.image}" alt="${meal.name}"></div>
      <div>
        <h3 class="listing-title">${meal.name}</h3>
        <p class="muted">${meal.seller} · ${meal.area}</p>
        <p class="muted">${meal.description}</p>
        <div class="qty-box" style="margin-top:12px;">
          <button class="qty-btn" type="button" data-cart-dec="${meal.slug}">−</button>
          <span class="qty-value">${qty}</span>
          <button class="qty-btn" type="button" data-cart-inc="${meal.slug}">+</button>
        </div>
      </div>
      <div>
        <p class="price-main">${currency(meal.price * qty)}</p>
        <a class="text-link" href="cart.html?remove=${meal.slug}" data-cart-remove="${meal.slug}">Remove</a>
      </div>
    </div>`).join('');
  const subtotal = enriched.reduce((sum, item) => sum + item.meal.price * item.qty, 0);
  const specialsDiscount = enriched.some(item => item.meal.special) ? 10 : 0;
  const total = Math.max(0, subtotal - specialsDiscount);
  summaryRoot.innerHTML = `
    <p class="eyebrow">Order summary</p>
    <h2 class="summary-title">Ready to checkout</h2>
    <div class="summary-list" style="margin-top:18px;">
      <div class="summary-line"><span class="muted">Subtotal</span><strong>${currency(subtotal)}</strong></div>
      <div class="summary-line"><span class="muted">Discount</span><strong>-${currency(specialsDiscount)}</strong></div>
      <div class="summary-line"><span class="muted">Pickup fee</span><strong>R0</strong></div>
    </div>
    <div class="divider"></div>
    <div class="summary-line"><span class="summary-title">Total</span><strong class="total-price">${currency(total)}</strong></div>
    <div class="split-actions" style="margin-top:22px;">
      <a class="btn btn-dark" href="checkout.html">Proceed to checkout</a>
      <a class="btn btn-light" href="browse.html">Continue shopping</a>
    </div>`;

  document.querySelectorAll('[data-cart-inc]').forEach(btn => btn.onclick = () => { updateCartQty(btn.dataset.cartInc, 1); renderCart(); });
  document.querySelectorAll('[data-cart-dec]').forEach(btn => btn.onclick = () => { updateCartQty(btn.dataset.cartDec, -1); renderCart(); });
  document.querySelectorAll('[data-cart-remove]').forEach(btn => btn.onclick = (e) => { e.preventDefault(); removeFromCart(btn.dataset.cartRemove); renderCart(); });
}

function renderWishlist() {
  const grid = document.getElementById('wishlist-grid');
  if (!grid) return;
  const params = getParams();
  const addSlug = params.get('add');
  if (addSlug && getMeal(addSlug)) addToWishlist(addSlug);
  const slugs = getWishlist();
  const items = slugs.map(getMeal).filter(Boolean);
  if (!items.length) {
    grid.innerHTML = `<div class="empty-state"><h3>Your wishlist is empty</h3><p>Save meals from the browse page and they will appear here.</p><a class="btn btn-dark" href="browse.html">Browse meals</a></div>`;
    return;
  }
  grid.innerHTML = items.map(meal => `
    <article class="listing-card">
      <div class="card-media"><img src="${meal.image}" alt="${meal.name}"></div>
      <div class="card-body">
        <div class="listing-top"><div><h3 class="listing-title">${meal.name}</h3><p class="muted">${meal.seller} · ${meal.area}</p></div><span class="vendor-pill">${meal.category}</span></div>
        <p class="muted">${meal.description}</p>
        <div class="price-row"><span class="price-main">${currency(meal.price)}</span>${meal.oldPrice ? `<span class="old-price">${currency(meal.oldPrice)}</span>` : ''}</div>
        <div class="split-actions" style="margin-top:16px;">
          <a class="btn btn-dark" href="cart.html?add=${meal.slug}">Add to cart</a>
          <a class="btn btn-light" href="${mealDetailPage(meal.slug)}">View details</a>
          <a class="btn btn-light" href="#" data-wishlist-remove="${meal.slug}">Remove</a>
        </div>
      </div>
    </article>`).join('');
  document.querySelectorAll('[data-wishlist-remove]').forEach(btn => btn.onclick = (e) => { e.preventDefault(); removeFromWishlist(btn.dataset.wishlistRemove); renderWishlist(); });
}

function renderCheckout() {
  const form = document.getElementById('checkout-form');
  const summaryRoot = document.getElementById('checkout-summary');
  if (!form || !summaryRoot) return;
  const cart = getCart().map(item => ({...item, meal: getMeal(item.slug)})).filter(item => item.meal);
  if (!cart.length) {
    summaryRoot.innerHTML = `<p class="eyebrow">Summary</p><h2 class="summary-title">No items in cart</h2><p class="muted">Add meals before checking out.</p><a class="btn btn-dark" href="browse.html">Browse meals</a>`;
    return;
  }
  const areaSelect = document.getElementById('checkout-area');
  const pickupSelect = document.getElementById('checkout-pickup');
  function fillPickupOptions(area) {
    pickupSelect.innerHTML = (pickupPoints[area] || []).map(point => `<option>${point}</option>`).join('');
  }
  fillPickupOptions(areaSelect.value);
  areaSelect.addEventListener('change', () => fillPickupOptions(areaSelect.value));
  const subtotal = cart.reduce((sum, item) => sum + item.meal.price * item.qty, 0);
  const discount = cart.some(item => item.meal.special) ? 10 : 0;
  const total = Math.max(0, subtotal - discount);
  summaryRoot.innerHTML = `
    <div class="checkout-stack">
      <div>
        <p class="eyebrow">Summary</p>
        <h2 class="summary-title">Order details</h2>
      </div>
      <div class="summary-list">
        ${cart.map(item => `<div class="summary-line"><span class="muted">${item.meal.name} × ${item.qty}</span><strong>${currency(item.meal.price * item.qty)}</strong></div>`).join('')}
        <div class="summary-line"><span class="muted">Discount</span><strong>-${currency(discount)}</strong></div>
        <div class="summary-line"><span class="muted">Pickup fee</span><strong>R0</strong></div>
      </div>
      <div class="divider"></div>
      <div class="summary-line"><span class="summary-title">Total</span><strong class="total-price">${currency(total)}</strong></div>
    </div>`;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    localStorage.setItem('jkk_last_order', JSON.stringify({ ...data, total, items: cart.map(item => ({name: item.meal.name, qty: item.qty})), orderNumber: `JKK-${Math.floor(Math.random() * 9000 + 1000)}` }));
    saveCart([]);
    window.location.href = 'confirmation.html';
  });
}

function renderConfirmation() {
  const summary = document.getElementById('confirmation-summary');
  if (!summary) return;
  const order = JSON.parse(localStorage.getItem('jkk_last_order') || 'null');
  if (!order) {
    summary.innerHTML = `<p class="muted">No recent order was found. You can still browse meals and place one.</p>`;
    return;
  }
  document.getElementById('confirmation-message').textContent = `Order ${order.orderNumber} was placed for pickup in ${order.area}.`;
  summary.innerHTML = `
    <div class="summary-line"><span class="muted">Order number</span><strong>${order.orderNumber}</strong></div>
    <div class="summary-line"><span class="muted">Customer</span><strong>${order.name}</strong></div>
    <div class="summary-line"><span class="muted">Phone</span><strong>${order.phone}</strong></div>
    <div class="summary-line"><span class="muted">Pickup point</span><strong>${order.pickup}</strong></div>
    <div class="summary-line"><span class="muted">Total</span><strong>${currency(order.total)}</strong></div>
    <div class="notice-card" style="margin-top:18px; text-align:left;">
      <p class="eyebrow">Items ordered</p>
      ${order.items.map(item => `<div class="summary-line"><span class="muted">${item.name} × ${item.qty}</span><strong>Added</strong></div>`).join('')}
    </div>`;
}

function handleQueryActions() {
  const params = getParams();
  const wishlistAdd = params.get('add');
  if (window.location.pathname.endsWith('wishlist.html') && wishlistAdd && getMeal(wishlistAdd)) {
    addToWishlist(wishlistAdd);
    const url = new URL(window.location.href); url.searchParams.delete('add'); history.replaceState({}, '', url.pathname + url.search);
  }
  const removeSlug = params.get('remove');
  if (window.location.pathname.endsWith('cart.html') && removeSlug) {
    removeFromCart(removeSlug);
    const url = new URL(window.location.href); url.searchParams.delete('remove'); history.replaceState({}, '', url.pathname + url.search);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  handleQueryActions();
  setBadgeCounts();
  renderHomeFeatured();
  renderBrowse();
  renderProduct();
  renderCart();
  renderCheckout();
  renderConfirmation();
  renderWishlist();
});
