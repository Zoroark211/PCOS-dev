
document.addEventListener("DOMContentLoaded", function () {
  // Navigate to question1.html on button click
  const startButton = document.querySelector(".buttons-main1");
  if (startButton) {
    startButton.addEventListener("click", function () {
      // console.log("Start Now clicked");
      window.location.href = "question1.html";
    });
  }

  // Enhance accordion accessibility (logging opened items)
  const accordions = document.querySelectorAll("details");

  // accordions.forEach(detail => {
  //   detail.addEventListener("toggle", () => {
  //     if (detail.open) {
  //       console.log(`Accordion opened: ${detail.querySelector("summary").textContent}`);
  //     }
  //   });
  // });

  accordions.forEach((accordion) => {
    accordion.addEventListener("toggle", function () {
      if (accordion.open) {
        // Close all other accordions
        accordions.forEach((item) => {
          if (item !== accordion) item.open = false;
        });
      }
    });
  });

  // Optional: Smooth scroll for in-page anchor links
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
