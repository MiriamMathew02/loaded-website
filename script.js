const dishes = [
  {
    name: "BBQ Strips",
    image: "Bbq Strips.webp",
    description: "BBQ Strips marinated in tangy sauce and grilled to perfection.",
  },
  {
    name: "BBQ Wings",
    image: "Bbq Wings.webp",
    description:
      "Succulent BBQ wings coated in a smoky, tangy sauce, grilled to perfection and served with a hint of spice.",
  },
  {
    name: "Cheese Zinger Chicken Burger",
    image: "Cheese Zinger Chicken Burger.webp",
    description:
      "Crunchy zinger chicken fillet topped with melted cheese, fresh veggies, and zesty mayo, all packed into a soft bun.",
  },
  {
    name: "Classic Veg Wrap",
    image: "Classic Veg Wrap.webp",
    description:
      "A soft tortilla wrap filled with crispy veggies, fresh lettuce, tangy mayo, and a hint of spice for a classic flavor.",
  },
  {
    name: "Classy Veg Burger",
    image: "Classy Veg Burger.webp",
    description:
      "A delightful veg patty topped with fresh lettuce, tomatoes, and creamy mayo, all inside a perfectly toasted bun for a classic veggie experience.",
  },
  {
    name: "Crispy Chicken n Cheese Wrap",
    image: "Crispy Chicken n Cheese Wrap.webp",
    description:
      "A flavorful wrap loaded with crispy fried chicken, melted cheese, and a zesty sauce, wrapped in a soft tortilla for the perfect crunch and creaminess in every bite",
  },
  {
    name: "Double Dynamite Chicken Burger",
    image: "Double Dynamite Chicken Burger.webp",
    description:
      "The Double Dynamite Chicken Burger features two crispy chicken patties, fiery dynamite sauce, fresh veggies, and melted cheese for an explosive taste sensation.",
  },
  {
    name: "Dynamite Chicken Burger",
    image: "Dynamite Chicken Burger.webp",
    description:
      "The Dynamite Chicken Burger brings a bold kick with a crispy chicken patty, topped with spicy dynamite sauce, fresh lettuce, and creamy cheese.",
  },
  {
    name: "Falafel Wrap",
    image: "Falafel Wrap.webp",
    description:
      "The Falafel Wrap features crispy falafel balls, fresh vegetables, and a zesty tahini sauce, all wrapped in a warm pita for a delightful vegetarian treat.",
  },
  {
    name: "French Fries",
    image: "French Fries.webp",
    description:
      "Enjoy our golden French Fries, perfectly crispy on the outside and fluffy on the inside, served with your choice of dipping sauce for the ultimate comfort snack",
  },
  {
    name: "Ice Tea",
    image: "Ice Tea.webp",
    description:
      "Quench your thirst with our refreshing Ice Tea, brewed to perfection and served chilled with a hint of citrus for a revitalizing taste.",
  },
  {
    name: "Loaded Corn Dog",
    image: "Loaded Corn Dog.webp",
    description:
      "Savor our Loaded Corn Dog, a deliciously crispy hot dog wrapped in golden batter and topped with zesty sauces and flavorful toppings for an irresistible bite!",
  },
  {
    name: "Loaded Fries With Chicken Large",
    image: "Loaded Fries With Chicken Large.webp",
    description:
      "Indulge in our Loaded Fries with Chicken Large, featuring crispy fries piled high with juicy chicken, melted cheese, and savory toppings for a hearty and satisfying treat!",
  },
  {
    name: "Loaded Hot Dog",
    image: "Loaded Hot Dog.webp",
    description: "Loaded Hot Dog topped with spicy sauces, jalapeños, and melted cheese",
  },
  {
    name: "Loaded Nachos",
    image: "Loaded Nachos with Chicken.webp",
    description: "Loaded Nachos topped with melted cheese, jalapeños, and savory toppings.",
  },
  {
    name: "Loaded Zinger Chicken Burger",
    image: "Loaded Zinger Chicken Burger.webp",
    description:
      "Loaded Zinger Chicken Burger featuring crispy chicken, zesty sauce, and fresh toppings.",
  },
  {
    name: "Original Strips",
    image: "Original Strips.webp",
    description: "Original Strips, perfectly seasoned for a classic, savory crunch.",
  },
  {
    name: "Original Wings",
    image: "Original Wings.webp",
    description: "Original Wings, tossed in a tangy sauce for a timeless flavor.",
  },
  {
    name: "Peppy Paneer Burger",
    image: "Peppy Paneer Burger.webp",
    description: "Peppy Paneer Burger, featuring spiced paneer and zesty sauces for a flavorful kick.",
  },
  {
    name: "Piri Piri Fries",
    image: "Piri Piri Fries.webp",
    description: "Piri Piri Fries, tossed in spicy Piri Piri seasoning for a bold flavor.",
  },
  {
    name: "Piri Piri Strips",
    image: "Piri Piri Strips.webp",
    description:
      "Piri Piri Strips, marinated chicken strips grilled to perfection with a zesty Piri Piri kick",
  },
  {
    name: "Piri Piri Wings",
    image: "Piri Piri Wings.webp",
    description:
      "Piri Piri Wings, crispy chicken wings tossed in a spicy Piri Piri sauce for a bold flavor.",
  },
  {
    name: "Sausage and Cheese Wrap",
    image: "Sausage and Cheese Wrap.webp",
    description:
      "Sausage and Cheese Wrap, a hearty combination of savory sausage and melted cheese, all wrapped in a soft tortilla.",
  },
  {
    name: "Strips in Hot Sauce",
    image: "Strips in Hot Sauce.webp",
    description:
      "Strips in Hot Sauce, featuring tender chicken strips coated in a spicy, tangy sauce for an extra kick!",
  },
  {
    name: "Supreme Crunch Chicken Wrap",
    image: "Supreme Crunch Chicken Wrap.webp",
    description:
      "Supreme Crunch Chicken Wrap, featuring crispy chicken and fresh veggies, all wrapped in a soft tortilla for a satisfying bite.",
  },
  {
    name: "Wings in Hot Sauce",
    image: "Wings in Hot Sauce.webp",
    description: "Wings in Hot Sauce, coated in a fiery blend of spices for a bold and tangy kick.",
  },
  {
    name: "Zinger Chicken Burger",
    image: "Zinger Chicken Burger.webp",
    description:
      "Zinger Chicken Burger, featuring a spicy, crispy chicken fillet topped with fresh lettuce and zesty sauce, served on a soft bun.",
  },
];

const menuGrid = document.getElementById("menu-grid");
const navToggle = document.querySelector(".menu-toggle");
const navClose = document.querySelector(".nav-close");
const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
const TOP_SHOW_NAV = 12;
let waitingToLeaveTop = false;

function renderMenu() {
  const fragment = document.createDocumentFragment();

  dishes.forEach((dish, index) => {
    const card = document.createElement("article");
    card.className = "dish-card";
    card.tabIndex = 0;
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
    fragment.appendChild(card);
  });

  menuGrid.appendChild(fragment);
}

function setNav(open) {
  document.body.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

function isTouchUi() {
  return window.matchMedia("(hover: none)").matches;
}

function setupTooltips() {
  const cards = menuGrid.querySelectorAll(".dish-card");

  cards.forEach((card) => {
    card.addEventListener("click", (event) => {
      if (!isTouchUi()) return;
      event.stopPropagation();
      const alreadyOpen = card.classList.contains("is-open");
      cards.forEach((other) => other.classList.remove("is-open"));
      if (!alreadyOpen) card.classList.add("is-open");
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Escape") card.classList.remove("is-open");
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
    history.pushState(null, "", href);
  });
});

window.addEventListener("scroll", () => {
  if (waitingToLeaveTop) {
    if (window.scrollY > TOP_SHOW_NAV + 8) waitingToLeaveTop = false;
    return;
  }
  if (window.scrollY <= TOP_SHOW_NAV) setHeaderHidden(false);
}, { passive: true });

window.addEventListener("popstate", () => {
  const id = (location.hash || "#home").slice(1);
  goToSection(id);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setNav(false);
});

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function setupTickers() {
  const LOOP_SECONDS = 28;

  document.querySelectorAll("[data-ticker]").forEach((root) => {
    const track = root.querySelector(".ticker-track");
    const group = track && track.querySelector(".ticker-group");
    if (!group) return;

    const syncClone = () => {
      const clone = track.querySelector('.ticker-group[aria-hidden="true"]');
      if (clone) {
        clone.style.minWidth = group.style.minWidth;
        clone.style.justifyContent = group.style.justifyContent;
      }
      return clone;
    };

    const layout = () => {
      group.style.minWidth = "";
      group.style.justifyContent = "";

      if (prefersReducedMotion()) {
        const clone = track.querySelector('.ticker-group[aria-hidden="true"]');
        if (clone) clone.remove();
        return 0;
      }

      if (group.scrollWidth < root.clientWidth) {
        group.style.minWidth = root.clientWidth + "px";
        group.style.justifyContent = "space-evenly";
      }

      let clone = syncClone();
      if (!clone) {
        clone = group.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("a").forEach((link) => {
          link.setAttribute("tabindex", "-1");
        });
        track.appendChild(clone);
      }
      return group.offsetWidth;
    };

    let offset = 0;
    let last = performance.now();
    let width = layout();

    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (width > 0 && !prefersReducedMotion()) {
        offset += (width / LOOP_SECONDS) * dt;
        if (offset >= width) offset -= width;
        root.scrollLeft = offset;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = layout();
        if (width > 0) offset = offset % width;
      }, 120);
    };
    window.addEventListener("resize", onResize);
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(onResize).observe(root);
    }
  });
}

renderMenu();
setupTooltips();
setupTickers();

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

if (location.hash && location.hash !== "#home") {
  const id = location.hash.slice(1);
  goToSection(id, true);
  window.addEventListener("load", () => goToSection(id, true), { once: true });
}
