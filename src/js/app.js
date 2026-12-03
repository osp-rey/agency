import burger from "./functions/burger.js";
import buttonsNote from "./functions/buttonsNote.js";
import changeModalTitle from "./functions/changeModalTitle.js";
import handlerSelect from "./functions/handlerSelect.js";
import inputmask from "./functions/inputmask.js";
import map from "./functions/maps.js";
import mediaAdaptive from "./functions/mediaAdaptive.js";
import sliders from "./functions/sliders.js";
import spoller from "./functions/spollers.js";
import tab from "./functions/tab.js";
import topHead from "./functions/topHead.js";

document.addEventListener("DOMContentLoaded", () => {
  burger();
  buttonsNote();
  changeModalTitle();
  inputmask();
  mediaAdaptive();
  topHead();
  tab();
  handlerSelect();
  sliders();
  spoller();
  map();

  Fancybox.bind("[data-fancybox]", {
    on: {
      destroy: (instance) => {
        const id = instance.getSlide().src;

        if (id.includes("#modal")) {
          const modal = document.querySelector(id);
          const inputNote = modal.querySelector(".input-note");
          const modalTitle = modal.querySelector(".modal__title[data-text]");

          if (inputNote) inputNote.value = "";
          if (modalTitle) modalTitle.textContent = modalTitle.dataset.text;
        }
      },
    },
  });
  // Fancybox.show([{ src: "#modal-specialty", type: "inline" }]);
});
