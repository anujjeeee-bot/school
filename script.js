const btn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const sidebarLinks = sidebar.querySelectorAll("a");

const toggleSidebar = () => {
  btn.classList.toggle("active");
  sidebar.classList.toggle("active");
};

btn.addEventListener("click", toggleSidebar);

sidebarLinks.forEach(link => {
  link.addEventListener("click", () => {
    btn.classList.remove("active");
    sidebar.classList.remove("active");
  });
});

document.addEventListener("click", (event) => {
  const clickedOutsideSidebar = !sidebar.contains(event.target) && !btn.contains(event.target);
  if (sidebar.classList.contains("active") && clickedOutsideSidebar) {
    btn.classList.remove("active");
    sidebar.classList.remove("active");
  }
});