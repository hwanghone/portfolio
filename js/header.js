document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector("#header");
  const topBtn = document.querySelector(".top-btn");
  const navLinks = document.querySelectorAll(".nav a");
  const sections = document.querySelectorAll("section[id]");

  function updateScrollState() {
    const scrollY = window.scrollY;

    header.classList.toggle("scroll", scrollY > 80);
    topBtn.classList.toggle("active", scrollY > 500);

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 160;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${sectionId}`
          );
        });
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;

      window.scrollTo({
        top: target.offsetTop,
        behavior: "smooth",
      });
    });
  });

  topBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  window.addEventListener("scroll", updateScrollState);
  updateScrollState();
});