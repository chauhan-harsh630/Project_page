let projectBtn = document.getElementById("pro");
let projectSection = document.querySelector(".Project");

projectBtn.addEventListener("click", function (e) {
  e.preventDefault(); // stop the default link jump
  projectSection.scrollIntoView({ behavior: "smooth" });
});
