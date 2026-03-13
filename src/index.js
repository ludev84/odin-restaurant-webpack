import "./styles.css";
import { initial_load, homeBtn, menuBtn, contactBtn } from "./page-load.js";
import { load_menu } from "./menu.js";
import { load_contact } from "./contact.js";

homeBtn.addEventListener("click", () => {
  initial_load();
  homeBtn.classList.add("selected");
  menuBtn.classList.remove("selected");
  contactBtn.classList.remove("selected");
});

menuBtn.addEventListener("click", () => {
  load_menu();
  homeBtn.classList.remove("selected");
  menuBtn.classList.add("selected");
  contactBtn.classList.remove("selected");
});

contactBtn.addEventListener("click", () => {
  load_contact();
  homeBtn.classList.remove("selected");
  menuBtn.classList.remove("selected");
  contactBtn.classList.add("selected");
});
