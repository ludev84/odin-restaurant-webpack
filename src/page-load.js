const content = document.querySelector("#content")

const homeBtn = document.querySelector(".homeBtn")
const menuBtn = document.querySelector(".menuBtn")
const contactBtn = document.querySelector(".contactBtn")

function initial_load() {
  content.textContent = ""
  content.classList.remove("image")
  homeBtn.classList.add("selected")
  menuBtn.classList.remove("selected")
  contactBtn.classList.remove("selected")

  const title = document.createElement("h1")
  title.textContent = 'Cafetería "El Triunfo"'

  const text = document.createElement("p")
  text.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident dolor vitae tempora esse officiis labore sunt fuga nam ipsa, enim iusto laudantium aspernatur itaque corporis qui officia assumenda fugit dicta laborum sed tempore! Doloribus cumque est, non, quisquam obcaecati magnam enim id, rem officia suscipit libero corrupti aspernatur consequuntur minus! Dolor quae quibusdam repellat. Aspernatur sit aliquid consectetur magnam suscipit."

  const horarios = document.createElement("h2")
  horarios.textContent = "Horarios"

  const dom = document.createElement("p")
  dom.textContent = "Domingo: 8am - 10pm"

  const lun = document.createElement("p")
  lun.textContent = "Lunes: 6am - 8pm"

  const mar = document.createElement("p")
  mar.textContent = "Martes: 6am - 8pm"

  const mie = document.createElement("p")
  mie.textContent = "Miércoles: 6am - 8pm"

  const jue = document.createElement("p")
  jue.textContent = "Jueves: 6am - 10pm"

  const vie = document.createElement("p")
  vie.textContent = "Viernes: 6am - 10pm"

  const sab = document.createElement("p")
  sab.textContent = "Sábado: 8am - 10pm"

  const visitanos = document.createElement("h2")
  visitanos.textContent = "Visítanos"

  const direccion = document.createElement("p")
  direccion.textContent = "123 Av Evergreen - Springfield, C.A."

  content.appendChild(title)
  content.appendChild(text)
  content.appendChild(horarios)
  content.appendChild(dom)
  content.appendChild(lun)
  content.appendChild(mar)
  content.appendChild(mie)
  content.appendChild(jue)
  content.appendChild(vie)
  content.appendChild(sab)
  content.appendChild(visitanos)
  content.appendChild(direccion)
}

initial_load()

export { initial_load, homeBtn, menuBtn, contactBtn }