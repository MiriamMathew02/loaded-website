const dishes = [
  {
    name: "BBQ Strips",
    category: "strips",
    image: "Bbq Strips.webp",
    description: "BBQ Strips marinated in tangy sauce and grilled to perfection.",
  },
  {
    name: "BBQ Wings",
    category: "wings",
    image: "Bbq Wings.webp",
    description:
      "Succulent BBQ wings coated in a smoky, tangy sauce, grilled to perfection and served with a hint of spice.",
  },
  {
    name: "Cheese Zinger Chicken Burger",
    category: "burgers",
    image: "Cheese Zinger Chicken Burger.webp",
    description:
      "Crunchy zinger chicken fillet topped with melted cheese, fresh veggies, and zesty mayo, all packed into a soft bun.",
  },
  {
    name: "Classic Veg Wrap",
    category: "wraps",
    image: "Classic Veg Wrap.webp",
    description:
      "A soft tortilla wrap filled with crispy veggies, fresh lettuce, tangy mayo, and a hint of spice for a classic flavor.",
  },
  {
    name: "Classy Veg Burger",
    category: "burgers",
    image: "Classy Veg Burger.webp",
    description:
      "A delightful veg patty topped with fresh lettuce, tomatoes, and creamy mayo, all inside a perfectly toasted bun for a classic veggie experience.",
  },
  {
    name: "Crispy Chicken n Cheese Wrap",
    category: "wraps",
    image: "Crispy Chicken n Cheese Wrap.webp",
    description:
      "A flavorful wrap loaded with crispy fried chicken, melted cheese, and a zesty sauce, wrapped in a soft tortilla for the perfect crunch and creaminess in every bite",
  },
  {
    name: "Double Dynamite Chicken Burger",
    category: "burgers",
    image: "Double Dynamite Chicken Burger.webp",
    description:
      "The Double Dynamite Chicken Burger features two crispy chicken patties, fiery dynamite sauce, fresh veggies, and melted cheese for an explosive taste sensation.",
  },
  {
    name: "Dynamite Chicken Burger",
    category: "burgers",
    image: "Dynamite Chicken Burger.webp",
    description:
      "The Dynamite Chicken Burger brings a bold kick with a crispy chicken patty, topped with spicy dynamite sauce, fresh lettuce, and creamy cheese.",
  },
  {
    name: "Falafel Wrap",
    category: "wraps",
    image: "Falafel Wrap.webp",
    description:
      "The Falafel Wrap features crispy falafel balls, fresh vegetables, and a zesty tahini sauce, all wrapped in a warm pita for a delightful vegetarian treat.",
  },
  {
    name: "French Fries",
    category: "sides",
    image: "French Fries.webp",
    description:
      "Enjoy our golden French Fries, perfectly crispy on the outside and fluffy on the inside, served with your choice of dipping sauce for the ultimate comfort snack",
  },
  {
    name: "Ice Tea",
    category: "drinks",
    image: "Ice Tea.webp",
    description:
      "Quench your thirst with our refreshing Ice Tea, brewed to perfection and served chilled with a hint of citrus for a revitalizing taste.",
  },
  {
    name: "Loaded Corn Dog",
    category: "hot-dogs",
    image: "Loaded Corn Dog.webp",
    description:
      "Savor our Loaded Corn Dog, a deliciously crispy hot dog wrapped in golden batter and topped with zesty sauces and flavorful toppings for an irresistible bite!",
  },
  {
    name: "Loaded Fries With Chicken Large",
    category: "sides",
    image: "Loaded Fries With Chicken Large.webp",
    description:
      "Indulge in our Loaded Fries with Chicken Large, featuring crispy fries piled high with juicy chicken, melted cheese, and savory toppings for a hearty and satisfying treat!",
  },
  {
    name: "Loaded Hot Dog",
    category: "hot-dogs",
    image: "Loaded Hot Dog.webp",
    description: "Loaded Hot Dog topped with spicy sauces, jalapeños, and melted cheese",
  },
  {
    name: "Loaded Nachos",
    category: "sides",
    image: "Loaded Nachos with Chicken.webp",
    description: "Loaded Nachos topped with melted cheese, jalapeños, and savory toppings.",
  },
  {
    name: "Loaded Zinger Chicken Burger",
    category: "burgers",
    image: "Loaded Zinger Chicken Burger.webp",
    description:
      "Loaded Zinger Chicken Burger featuring crispy chicken, zesty sauce, and fresh toppings.",
  },
  {
    name: "Original Strips",
    category: "strips",
    image: "Original Strips.webp",
    description: "Original Strips, perfectly seasoned for a classic, savory crunch.",
  },
  {
    name: "Original Wings",
    category: "wings",
    image: "Original Wings.webp",
    description: "Original Wings, tossed in a tangy sauce for a timeless flavor.",
  },
  {
    name: "Peppy Paneer Burger",
    category: "burgers",
    image: "Peppy Paneer Burger.webp",
    description: "Peppy Paneer Burger, featuring spiced paneer and zesty sauces for a flavorful kick.",
  },
  {
    name: "Piri Piri Fries",
    category: "sides",
    image: "Piri Piri Fries.webp",
    description: "Piri Piri Fries, tossed in spicy Piri Piri seasoning for a bold flavor.",
  },
  {
    name: "Piri Piri Strips",
    category: "strips",
    image: "Piri Piri Strips.webp",
    description:
      "Piri Piri Strips, marinated chicken strips grilled to perfection with a zesty Piri Piri kick",
  },
  {
    name: "Piri Piri Wings",
    category: "wings",
    image: "Piri Piri Wings.webp",
    description:
      "Piri Piri Wings, crispy chicken wings tossed in a spicy Piri Piri sauce for a bold flavor.",
  },
  {
    name: "Sausage and Cheese Wrap",
    category: "wraps",
    image: "Sausage and Cheese Wrap.webp",
    description:
      "Sausage and Cheese Wrap, a hearty combination of savory sausage and melted cheese, all wrapped in a soft tortilla.",
  },
  {
    name: "Strips in Hot Sauce",
    category: "strips",
    image: "Strips in Hot Sauce.webp",
    description:
      "Strips in Hot Sauce, featuring tender chicken strips coated in a spicy, tangy sauce for an extra kick!",
  },
  {
    name: "Supreme Crunch Chicken Wrap",
    category: "wraps",
    image: "Supreme Crunch Chicken Wrap.webp",
    description:
      "Supreme Crunch Chicken Wrap, featuring crispy chicken and fresh veggies, all wrapped in a soft tortilla for a satisfying bite.",
  },
  {
    name: "Wings in Hot Sauce",
    category: "wings",
    image: "Wings in Hot Sauce.webp",
    description: "Wings in Hot Sauce, coated in a fiery blend of spices for a bold and tangy kick.",
  },
  {
    name: "Zinger Chicken Burger",
    category: "burgers",
    image: "Zinger Chicken Burger.webp",
    description:
      "Zinger Chicken Burger, featuring a spicy, crispy chicken fillet topped with fresh lettuce and zesty sauce, served on a soft bun.",
  },
];

const menuGrid = document.getElementById("menu-grid");
const navToggle = document.querySelector(".menu-toggle");
const navClose = document.querySelector(".nav-close");
const navLinks = document.querySelectorAll('.navbar a[href^="#"], .hero-cta[href^="#"]');
const TOP_SHOW_NAV = 12;
let waitingToLeaveTop = false;

function renderMenu() {
  const fragment = document.createDocumentFragment();
  const groups = new Map();
  const categoryIcons = {
    burgers: '<path d="M3 11a9 9 0 0 1 18 0H3ZM3 14c1-1 2 1 3 0s2 1 3 0 2 1 3 0 2 1 3 0 2 1 3 0 2 1 3 0M4 16.5h16M4 18.5h16a1 1 0 0 1-1 2H5a1 1 0 0 1-1-2ZM7 8h.01M10 6h.01M14 7h.01M17 8h.01"/>',
    wraps: '<path d="M4 15 15 4c2-2 7 3 5 5L9 20c-2 2-7-3-5-5ZM4 15c2-2 7 3 5 5M13 6c2 0 5 3 5 5M7 13l4 4m-2-7 4 4m-2-7 4 4M16 5l1 2 2 1"/>',
    wings: '<path d="M4 13c-2-4 1-8 5-7 2 0 3 2 4 4l4 1c2 0 3 2 2 4s-3 2-5 1l-4 2c-3 1-5-1-6-5Z"/><path d="m18 11 2-2m-1 6 2 1M7 9l1 1m2-2 1 2m-5 3 1 1m3-2 1 1m-2 2 1 1"/>',
    strips: '<path d="M5 4c2-1 4 1 4 3l-2 12c0 2-4 2-4 0L4 7c0-1 0-2 1-3ZM13 4c2-1 4 1 4 3l3 11c1 2-3 3-4 1L12 7c0-1 0-2 1-3ZM6 7l.5 1M5.5 11l.5 1m-.5 3 .5 1M14 7l1 1m0 3 1 1m0 3 1 1"/>',
    sides: '<path d="M5 9h14l-2 11H7L5 9ZM7 9 6 3m3 6L9 4m3 5V3m3 6 2-6m0 6 2-4M8 13h8m-6 3h4"/>',
    'hot-dogs': '<path d="M4 15 15 4c2-2 5-1 5 1 1 1 0 2-1 3L8 19c-2 2-5 1-5-1-1-1 0-2 1-3ZM6 13l2 1 1-3 3 1 1-3 3 1M5 17 17 5M8 19 20 7"/>',
    drinks: '<path d="M6 7h12l-1 13H7L6 7ZM5 7h14M12 7l2-4h3M8 12h8m-7 3 2 2m2-2 2 2"/>',
  };

  document.querySelectorAll('.menu-filters [data-category]:not([data-category="all"])').forEach((button) => {
    const category = button.dataset.category;
    const heading = document.createElement("h2");
    heading.className = "menu-category-heading";
    heading.dataset.category = category;
    const label = document.createElement("span");
    label.className = "menu-category-label";
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "1.4");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = categoryIcons[category];
    label.append(icon, document.createTextNode(button.textContent));
    heading.appendChild(label);
    groups.set(category, { heading, cards: [] });
  });

  dishes.forEach((dish, index) => {
    const card = document.createElement("article");
    card.className = "dish-card";
    card.dataset.category = dish.category;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-describedby", `dish-tip-${index}`);

    const photo = document.createElement("div");
    photo.className = "dish-photo";

    const img = document.createElement("img");
    img.src = "assets/" + encodeURIComponent(dish.image);
    img.alt = dish.name;
    img.width = 640;
    img.height = 426;
    img.decoding = "async";
    if (index > 7) img.loading = "lazy";
    photo.appendChild(img);

    const tip = document.createElement("p");
    tip.className = "dish-tooltip";
    tip.id = `dish-tip-${index}`;
    tip.textContent = dish.description;
    tip.setAttribute("role", "tooltip");
    photo.appendChild(tip);

    const name = document.createElement("h3");
    name.className = "dish-name";
    name.textContent = dish.name;

    card.append(photo, name);
    groups.get(dish.category).cards.push(card);
  });

  groups.forEach(({ heading, cards }) => {
    if (!cards.length) return;
    fragment.append(heading, ...cards);
  });
  menuGrid.appendChild(fragment);
}

function setNav(open) {
  document.body.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

function setupTooltips() {
  const cards = menuGrid.querySelectorAll(".dish-card");
  const dialog = document.querySelector(".dish-dialog");
  const dialogTitle = document.getElementById("dish-dialog-title");
  const dialogDescription = document.getElementById("dish-dialog-description");
  const closeButton = dialog.querySelector(".dish-dialog-close");
  let activeCard = null;

  function openDetails(card) {
    activeCard = card;
    dialogTitle.textContent = card.querySelector(".dish-name").textContent;
    dialogDescription.textContent = card.querySelector(".dish-tooltip").textContent;
    dialog.showModal();
    closeButton.focus();
  }

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (activeCard && activeCard.isConnected && !activeCard.hidden) {
      activeCard.focus({ preventScroll: true });
    }
    activeCard = null;
  });

  cards.forEach((card) => {
    card.addEventListener("click", (event) => {
      event.stopPropagation();
      openDetails(card);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Escape") card.classList.remove("is-open");
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetails(card);
      }
    });
  });

  document.addEventListener("click", () => {
    cards.forEach((card) => card.classList.remove("is-open"));
  });
}

function setHeaderHidden(hidden) {
  const header = document.querySelector(".site-header");
  document.body.classList.toggle("header-hidden", hidden);
  header.setAttribute("aria-hidden", hidden ? "true" : "false");
  if (hidden) header.setAttribute("inert", "");
  else header.removeAttribute("inert");
}

function scrollBehavior(instant) {
  return instant || prefersReducedMotion() ? "auto" : "smooth";
}

function goToSection(id, instant) {
  setNav(false);
  if (id && id !== "home" && !document.getElementById(id)) return;

  if (!id || id === "home") {
    waitingToLeaveTop = false;
    setHeaderHidden(false);
    window.scrollTo({ top: 0, behavior: scrollBehavior(instant) });
    return;
  }

  const target = document.getElementById(id);
  if (!target) return;

  waitingToLeaveTop = window.scrollY <= TOP_SHOW_NAV;
  setHeaderHidden(true);
  const top = target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: scrollBehavior(instant) });
}

navToggle.addEventListener("click", () => {
  setNav(!document.body.classList.contains("nav-open"));
});

navClose.addEventListener("click", () => setNav(false));

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    event.preventDefault();
    const id = href.slice(1);
    goToSection(id);
  });
});

window.addEventListener("scroll", () => {
  if (waitingToLeaveTop) {
    if (window.scrollY > TOP_SHOW_NAV + 8) waitingToLeaveTop = false;
    return;
  }
  if (window.scrollY <= TOP_SHOW_NAV) setHeaderHidden(false);
}, { passive: true });

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setNav(false);
});

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

renderMenu();
setupTooltips();

document.querySelectorAll("[data-category][aria-pressed]").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.category;
    document.querySelectorAll("[data-category][aria-pressed]").forEach((filter) => {
      filter.setAttribute("aria-pressed", String(filter === button));
    });
    menuGrid.querySelectorAll("[data-category]").forEach((item) => {
      item.hidden = selected !== "all" && item.dataset.category !== selected;
      item.classList.remove("is-open");
    });
  });
});

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

if (location.hash) {
  history.replaceState(null, "", location.pathname + location.search);
}
goToSection("home", true);
window.addEventListener("load", () => goToSection("home", true), { once: true });
