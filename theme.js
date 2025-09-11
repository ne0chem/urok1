const themeImg = document.querySelector(".theme-img");
const root = document.querySelector("body");
let isDark = false;
const darkStyles = {
  "--color-base": "#fff",
  "--color-container": "rgb(199, 198, 198)",
};
const lightStyles = {
  "--color-base": "rgb(199, 198, 198)",
  "--color-container": "#fff",
};

themeImg.addEventListener("click", () => {
  if (isDark) {
    Object.entries(lightStyles).forEach(([propetry, value]) => {
      root.style.setProperty(propetry, value);
    });
  } else {
    Object.entries(darkStyles).forEach(([propetry, value]) => {
      root.style.setProperty(propetry, value);
    });
  }
  isDark = !isDark;
});
