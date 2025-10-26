class Todo {
    constructor() {
      this.tasks = JSON.parse(localStorage.getItem("tasks")) || []
      this.term = ""
      this.editIndex = null
      this.lista = document.getElementById("lista")
      this.draw()
  
      document.addEventListener("click", (e) => {
        if (this.editIndex !== null && !e.target.closest(".task-item")) {
          this.saveEdit()
        }
      })
    }
  
    draw() {
      this.lista.innerHTML = ""
      this.filteredTasks().forEach((t, i) => {
        let div = document.createElement("div")
        div.classList.add("task-item")
  
        if (this.editIndex == i) {
          div.innerHTML = `
            <input type="checkbox" class="check" data-i="${i}" ${t.done ? "checked" : ""}>
            <input type="text" class="edit-input" id="editText" value="${t.text}">
            <input type="date" id="editDate" value="${t.date || ""}">
            <button class="edit-save">Zapisz</button>
          `
          div.querySelector(".edit-save").onclick = () => this.saveEdit()
        } else {
          let highlightedText = t.text
          if (this.term.length >= 2) {
            highlightedText = t.text.replace(new RegExp(this.term, "gi"),
              match => `<span class="highlight">${match}</span>`)
          }
  
          div.innerHTML = `
            <input type="checkbox" class="check" data-i="${i}" ${t.done ? "checked" : ""}>
            <span class="${t.done ? 'done' : ''}" data-i="${i}" class="text-span">${highlightedText} (${t.date || "bez daty"})</span>
            <button class="usun" data-i="${i}">Usuń</button>
          `
        }
        this.lista.appendChild(div)
      })
  
      document.querySelectorAll(".check").forEach(c => {
        c.onchange = e => {
          let i = e.target.dataset.i
          this.tasks[i].done = e.target.checked
          this.save()
        }
      })
  
      document.querySelectorAll(".usun").forEach(b =>
        b.onclick = e => this.deleteTask(e.target.dataset.i)
      )
  
      document.querySelectorAll("#lista span").forEach(s => {
        s.onclick = (e) => {
          let idx = e.target.dataset.i
          this.editIndex = idx
          this.draw()
        }
      })
    }
  
    saveEdit() {
      let newText = document.getElementById("editText").value
      let newDate = document.getElementById("editDate").value
      if (newText.length >= 3) {
        this.tasks[this.editIndex].text = newText
        this.tasks[this.editIndex].date = newDate
      }
      this.editIndex = null
      this.save()
    }
  
    addTask(txt, date) {
      if (txt.length < 3 || txt.length > 255) return
      this.tasks.push({ text: txt, date, done: false })
      this.save()
    }
  
    deleteTask(i) {
      this.tasks.splice(i, 1)
      this.save()
    }
  
    filteredTasks() {
      if (this.term.length < 2) return this.tasks
      return this.tasks.filter(t =>
        t.text.toLowerCase().includes(this.term.toLowerCase()))
    }
  
    save() {
      localStorage.setItem("tasks", JSON.stringify(this.tasks))
      this.draw()
    }
  }
  
  let todo = new Todo()
  document.getElementById("dodaj").onclick = () => {
    let txt = document.getElementById("noweZadanie").value
    let date = document.getElementById("dataZadania").value
    todo.addTask(txt, date)
    document.getElementById("noweZadanie").value = ""
  }
  
  document.getElementById("search").oninput = e => {
    todo.term = e.target.value
    todo.draw()
  }
  