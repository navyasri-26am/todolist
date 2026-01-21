let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

 
let currentFilter="all";

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTask(){
 const input =document.getElementById("taskInput");
    const text=input.value.trim();

    if(text ===""){
        alert("Please Enter a Task");
        return;
    }
    tasks.push({
      id:Date.now(),
      text:text,
      completed:false
    });
    input.value="";
    saveTasks();
    renderTasks();
}
function toggleComplete(id){
   const task=tasks.find(t=>t.id ===id);
   if(!task)return;
   task.completed=!task.completed;
    saveTasks();
    renderTasks();
}

function editTask(id){
    const task=tasks.find(t=>t.id===id);
 
    const newText=prompt("Edit task: ",task.text);
    if(newText && newText.trim()!==""){
       task.text=newText.trim();
        saveTasks();
        renderTasks();
    }
}

function deleteTask(id){
   tasks=tasks.filter(t=>t.id!==id);
        saveTasks();
        renderTasks();
    
}

function filterTask(type){
    currentFilter=type;
    renderTasks();
}

function renderTasks(){
    const list=document.getElementById("taskList");
    list.innerHTML="";

    let filteredTasks=tasks;
    if(currentFilter=== "completed"){
        filteredTasks=tasks.filter(t=>t.completed);
    }else if(currentFilter=== "pending"){
        filteredTasks=tasks.filter(t=>!t.completed);
    }

    filteredTasks.forEach((task)=>{
        list.innerHTML +=
        `<li class="list-group-item d-flex  justify-content-between align-items-center">
            <span class="task-text ${task.completed ? "completed" : ""}" onclick="toggleComplete(${task.id})">
                ${task.text}</span>
                <div>
                    <button class="btn btn-sm btn-warning me-1" oncilck="editTask(${task.id})">Edit</button>
                    <button class="btn btn-sm btn-danger me-1" oncilck="deleteTask(${task.id})">Delete</button>
                </div>
        </li>`;
    });
}
renderTasks();




