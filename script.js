const form = document.querySelector(".todo-form")
const list = document.querySelector(".todo-list")

let api = "http://localhost:3000/todos"

async function render() {
    list.innerHTML = ""
    
    let response = await fetch(api)
    let todos = await response.json()

    todos.forEach((todo) => addCard(todo))
}

render()

form.onsubmit = async (e) => {
    e.preventDefault()

    let input = form.querySelector("input")
    if (input.value.trim() === "") return

    const product = {
        name: input.value,
        time: new Date().toLocaleTimeString([], { timeStyle: 'short' })
    }

    await fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
    })

    await render()
    input.value = ""
}


function addCard(item) {
    const card = document.createElement("div")
    card.classList.add("todo-card")

    card.innerHTML = `
         <div class="todo-header">
            <span>${item.name || item.title}</span>
            <div class="actions">
                <button class="delete" onclick="removeCard('${item.id}')">❌</button>
                <button class="delete" onclick="editCard('${item.id}')">✏️</button>
            </div>
        </div>
        <span class="time">${item.time || '00:00'}</span>
    `

    list.append(card)
}

async function removeCard(id) {
    let check = confirm("Хотите удалить ?")

    if (check) {
        await fetch(api + "/" + id, {
            method: 'DELETE'
        })
        await render()
    }
}

async function editCard(id) {
    let newTitle = prompt("Введите новое имя!")

    if (newTitle && newTitle.trim() !== "") {
        const product = {
            name: newTitle,
            time: new Date().toLocaleTimeString([], { timeStyle: 'short' })
        }

        await fetch(api + "/" + id, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        })
        
        await render()
    }
}