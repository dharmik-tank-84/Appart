// Add this script before the closing </body> tag

document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.querySelector(".navbar-toggler");
  const mobileMenu = document.createElement("div");

  mobileMenu.className = "mobile-menu";

  const menuItems = [
    "Home",
    "Product",
    "Features",
    "Reviews",
    "Contact",
    "Blog",
  ];

  const closeButton = document.createElement("div");
  closeButton.className = "close-btn";
  closeButton.innerHTML = '<i class="fa-solid fa-times"></i>';

  mobileMenu.appendChild(closeButton);

  const menuList = document.createElement("ul");
  menuList.setAttribute("role", "menu");
  menuList.style.listStyle = "none";
  menuList.style.padding = "50px 0";
  menuList.style.margin = "0";

  menuItems.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    listItem.tabIndex = 0;
    listItem.setAttribute("role", "menuitem");
    menuList.appendChild(listItem);
  });

  mobileMenu.appendChild(menuList);
  document.body.appendChild(mobileMenu);

  function openMenu() {
    mobileMenu.classList.add("open");
    document.body.style.overflow = "hidden";
    // focus first item for accessibility
    const first = mobileMenu.querySelector("[role=menuitem]");
    if (first) first.focus();
  }

  function closeMenu() {
    mobileMenu.classList.remove("open");
    document.body.style.overflow = "";
    if (toggleButton) toggleButton.focus();
  }

  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      openMenu();
    });
  }

  closeButton.addEventListener("click", function () {
    closeMenu();
  });

  // close when clicking a menu item
  menuList.addEventListener("click", function (e) {
    if (e.target && e.target.matches("li")) {
      closeMenu();
    }
  });

  // close on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  // close when clicking outside menu content
  mobileMenu.addEventListener("click", function (e) {
    if (e.target === mobileMenu) closeMenu();
  });
});
