import menuImg from "./assets/menu.jpg"

export function load_menu() {
  content.textContent = ""
  content.classList.add("image")

  const image = document.createElement("img")
  image.src = menuImg

  content.appendChild(image)
}