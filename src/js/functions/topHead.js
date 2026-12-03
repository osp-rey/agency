export default function topHead() {
  const items = document.querySelectorAll("._top-head");

  if (items.length) {
    const headerHeight = document.querySelector(".header").clientHeight;

    function changeTop() {
      items.forEach((item) => {
        if (
          item.classList.contains("_lap-min") &&
          window.matchMedia("(max-width: 1026px)").matches
        )
          return;
        item.style.top = `${headerHeight + 15}px`;
      });
    }
    changeTop();

    window.visualViewport.addEventListener("resize", changeTop);
    window.visualViewport.addEventListener("scroll", changeTop);
  }
}
