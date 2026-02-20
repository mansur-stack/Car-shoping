const cars = [
  {
    id: 1,
    brand: "Mercedes-Benz",
    name: "S-Class 500",
    category: "sedan",
    price: "450,000,000",
    badge: "Yangi",
    badgeType: "new",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
    engine: "3.0L 6-silindr",
    accel: "4.9 sek",
    year: "2024",
    fuel: "Benzin",
    trans: "Avtomat",
    colors: "8 rang",
    desc: "Mercedes-Benz S-Class — dunyo boyicha eng mashhur premium sedanlardan biri. Oliy darajadagi komfort, ilg'or texnologiya va bezovta qiluvchi kuchli dvigatel bilan jihozlangan.",
  },
  {
    id: 2,
    brand: "BMW",
    name: "X7 xDrive",
    category: "suv",
    price: "520,000,000",
    badge: "Hot",
    badgeType: "hot",
    img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
    engine: "4.4L V8",
    accel: "4.7 sek",
    year: "2024",
    fuel: "Benzin",
    trans: "Avtomat",
    colors: "12 rang",
    desc: "BMW X7 — katta oila uchun mo'ljallangan flagship SUV. 7 o'rindiqli salon, panorama tom va eng so'nggi BMW texnologiyalari bilan.",
  },
  {
    id: 3,
    brand: "Porsche",
    name: "911 Carrera S",
    category: "sport",
    price: "980,000,000",
    badge: "Sport",
    badgeType: "hot",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    engine: "3.0L Twin-Turbo",
    accel: "3.5 sek",
    year: "2024",
    fuel: "Benzin",
    trans: "PDK",
    colors: "15 rang",
    desc: "Porsche 911 — ikonik sport avtomobil. 450 ot kuchli dvigatel, precision steering va uniqal drayving tajribasi bilan.",
  },
  {
    id: 4,
    brand: "Tesla",
    name: "Model S Plaid",
    category: "electric",
    price: "620,000,000",
    badge: "Elektr",
    badgeType: "new",
    img: "https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?w=600&q=80",
    engine: "3 Elektr motor",
    accel: "1.99 sek",
    year: "2024",
    fuel: "Elektr",
    trans: "1-bosqichli",
    colors: "6 rang",
    desc: "Tesla Model S Plaid — dunyodagi eng tez seriyali avtomobil. 1020 ot kuchi, 600+ km quvvat zaxirasi va futuristik ichki dizayn.",
  },
  {
    id: 5,
    brand: "Range Rover",
    name: "Autobiography",
    category: "suv",
    price: "720,000,000",
    badge: "Yangi",
    badgeType: "new",
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
    engine: "4.4L V8 diesel",
    accel: "5.1 sek",
    year: "2024",
    fuel: "Dizel",
    trans: "Avtomat",
    colors: "10 rang",
    desc: "Range Rover Autobiography — eng yuqori darajadagi brittanik lux SUV. Off-road qobiliyati va salon qulayligi kamdan-kam kombinatsiya.",
  },
  {
    id: 6,
    brand: "Audi",
    name: "RS e-tron GT",
    category: "electric",
    price: "580,000,000",
    badge: "Elektr",
    badgeType: "new",
    img: "https://images.unsplash.com/photo-1614026480209-cd9934144671?w=600&q=80",
    engine: "2 Elektr motor",
    accel: "3.3 sek",
    year: "2024",
    fuel: "Elektr",
    trans: "2-bosqichli",
    colors: "8 rang",
    desc: "Audi RS e-tron GT — elektrli granturizmo. 598 ot kuchi, quattro all-wheel drive va Audi ning ikonik dizayn DNK.",
  },
  {
    id: 7,
    brand: "Ferrari",
    name: "Roma Spider",
    category: "sport",
    price: "1,850,000,000",
    badge: "Eksklyuziv",
    badgeType: "hot",
    img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80",
    engine: "3.9L V8 Twin-Turbo",
    accel: "3.4 sek",
    year: "2024",
    fuel: "Benzin",
    trans: "DCT 8-bosqich",
    colors: "Maxsus",
    desc: "Ferrari Roma Spider — kabriolet versiyasi. Ochiq tom va Ferrari ning afsonaviy drayving dinamikasi bilan to'liq yangi tajriba.",
  },
  {
    id: 8,
    brand: "Lexus",
    name: "LX 600 F Sport",
    category: "suv",
    price: "390,000,000",
    badge: "",
    badgeType: "",
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80",
    engine: "3.5L V6 Twin-Turbo",
    accel: "6.2 sek",
    year: "2024",
    fuel: "Benzin",
    trans: "Avtomat",
    colors: "9 rang",
    desc: "Lexus LX 600 — yapon lux SUV ning eng yuqori versiyasi. Mukammal ishonchlilik, premium komfort va kuchli off-road qobiliyati.",
  },
  {
    id: 9,
    brand: "Mercedes-AMG",
    name: "GT 63 S",
    category: "sport",
    price: "750,000,000",
    badge: "AMG",
    badgeType: "hot",
    img: "https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?w=600&q=80",
    engine: "4.0L V8 Biturbo",
    accel: "3.2 sek",
    year: "2024",
    fuel: "Benzin",
    trans: "AMG SPEEDSHIFT",
    colors: "11 rang",
    desc: "Mercedes-AMG GT 63 S — 4 o'rindiqli super sedan. 630 ot kuchi bilan trek va ko'chada ham mukammal ishlaydi.",
  },
];

let activeFilter = "all";
let searchQuery = "";

function renderCars() {
  const grid = document.getElementById("carsGrid");
  const noResults = document.getElementById("noResults");

  let filtered = cars.filter((c) => {
    const matchFilter = activeFilter === "all" || c.category === activeFilter;
    const matchSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery) ||
      c.brand.toLowerCase().includes(searchQuery);
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    noResults.classList.add("show");
  } else {
    noResults.classList.remove("show");
    grid.innerHTML = filtered
      .map(
        (c) => `
      <div class="car-card" onclick="openModal(${c.id})">
        ${c.badge ? `<div class="car-badge ${c.badgeType === "new" ? "new" : ""}">${c.badge}</div>` : ""}
        <div class="car-img-wrap">
          <img src="${c.img}" alt="${c.name}" loading="lazy">
        </div>
        <div class="car-info">
          <div class="car-brand">${c.brand}</div>
          <div class="car-name">${c.name}</div>
          <div class="car-specs">
            <div class="spec">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></svg>
              ${c.engine}
            </div>
            <div class="spec">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              ${c.accel}
            </div>
            <div class="spec">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/></svg>
              ${c.year}
            </div>
          </div>
          <div class="car-bottom">
            <div class="car-price">
              ${c.price} <small>so'm dan</small>
            </div>
            <button class="car-btn">Batafsil</button>
          </div>
        </div>
      </div>
    `,
      )
      .join("");
  }
}

function openModal(id) {
  const c = cars.find((x) => x.id === id);
  document.getElementById("modalImg").src = c.img;
  document.getElementById("modalBrand").textContent = c.brand;
  document.getElementById("modalName").textContent = c.name;
  document.getElementById("modalEngine").textContent = c.engine;
  document.getElementById("modalAccel").textContent = c.accel;
  document.getElementById("modalYear").textContent = c.year;
  document.getElementById("modalFuel").textContent = c.fuel;
  document.getElementById("modalTrans").textContent = c.trans;
  document.getElementById("modalColors").textContent = c.colors;
  document.getElementById("modalDesc").textContent = c.desc;
  document.getElementById("modalPrice").textContent = c.price + " so'm";
  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(e) {
  if (e.target === document.getElementById("modalOverlay")) closeModalDirect();
}
function closeModalDirect() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

// Filters
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderCars();
  });
});

// Search
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.toLowerCase();
  renderCars();
});

renderCars();
