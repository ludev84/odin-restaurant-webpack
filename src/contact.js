import contactImg from "./assets/contact.png"

export function load_contact() {
  content.textContent = ""
  content.classList.add("image")

  const image = document.createElement("img")
  image.src = contactImg

  content.appendChild(image)
}