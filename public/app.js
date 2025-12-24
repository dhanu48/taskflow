const API_URL = "/api/tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const loading = document.getElementById("loading");

async function loadTasks() {

    loading.classList.remove("d-none");

    list.innerHTML = "";

    try{

        const res = await fetch(API_URL);

        const tasks = await res.json();

        renderTasks(tasks);

    }
    catch(err){

        list.innerHTML = `<li class="list-group-item text-danger">Error loading tasks </li>`

    }

    finally{

        loading.classList.add("d-none");

    }
}

function renderTasks(tasks){

    list.innerHTML = "";

    if(tasks.length ===0){

        list.innerHTML = 

            `<li class="list-group-item text-center text-muted">No tasks yet.</li>`;
        
        return;

    }

    tasks.forEach((task)=>{

        const li = document.createElement("li");

        li.className = 

            "list-group-item d-flex justify-content-between align-items-center";

        const titleSpan = document.createElement("span");

        titleSpan.textContent = task.title;

        if(task.completed){

            titleSpan.classList.add("text-decoration-line-through","text-muted")

        }

        const btnGroup = document.createElement("div");
        btnGroup.className = "btn-group btn-group-sm";

        const toggleBtn = document.createElement("button");
        toggleBtn.className = `btn ${task.completed?"btn-outline-secondary" : "btn-outline-success"}`;
        toggleBtn.textContent = task.completed? "Undo" : "Done";
        toggleBtn.onclick = () => toggleTask(task._id);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-outline-danger";
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(task._id);

        btnGroup.appendChild(toggleBtn);
        btnGroup.appendChild(deleteBtn);

        li.appendChild(titleSpan);
        li.appendChild(btnGroup);
        list.appendChild(li);

    });
}

form.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const title = input.value.trim();

    if(!title) return;

    await fetch(API_URL,{

        method : "POST",

        headers : { "Content-Type" : "application/json"},

        body : JSON.stringify({title})
    });

    input.value = "";
    loadTasks();
});

async function toggleTask(id){

    await fetch(`${API_URL}/${id}`,{method : "PATCH"});

    loadTasks();
    
}

async function deleteTask(id){

    await fetch(`${API_URL}/${id}`,{method : "DELETE"});

    loadTasks();
    
}

loadTasks();