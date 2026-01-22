document.addEventListener("mousemove", (e) => {
  const x = e.clientX + "px";
  const y = e.clientY + "px";

  document.querySelector(".lanterna").style.setProperty("--x", x);
  document.querySelector(".lanterna").style.setProperty("--y", y);
});
