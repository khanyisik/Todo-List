 let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
 let todoArray = [];

const todolist = document.getElementById('todolist');
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('add');
//var addBtn = document.getElementById("add");

addBtn.addEventListener("click", function(){
   
    const taskText = todoInput.value.trim();
  
    if(taskText === ""){
        alert("Please enter a valid text");
        return;
    }

    const text = {
        id: Date.now(),
        text: taskText
    }

    todoArray.push(text);

    const li = document.createElement('li');
    li.classList.add("todo-item");
    li.draggable = true;

    const checkbox = document.createElement('Input');
    checkbox.type = 'checkbox';

    const textSpan = document.createElement('span');
    textSpan.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "X";
    deleteButton.classList.add("delete-btn");

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(deleteButton);
    
    todolist.appendChild(li);

    li.addEventListener("dragstart", handleDragStart);
    li.addEventListener("dragover", handleDragOver);
    li.addEventListener("drop", handleDrop);
    li.addEventListener("dragend", handleDragEnd);


   deleteButton.addEventListener("click", function(){
    todoArray = todoArray.filter(t => t.id !== text.id);
    todolist.removeChild(li);
   })

  
   todoInput.value = "";

   //addDragAndDropHandlers(li);
 
});
let draggedItem = null;

function handleDragStart(event) {
    draggedItem = this;  // the <li> being dragged
    this.style.opacity = "0.4";
}

function handleDragOver(event) {
    event.preventDefault(); // IMPORTANT: allows dropping
}

function handleDrop(event) {
    event.preventDefault();

    if (this !== draggedItem) {
        // Insert dragged item before the item you dropped onto
        this.parentNode.insertBefore(draggedItem, this);
    }
}

function handleDragEnd() {
    this.style.opacity = "1";
    draggedItem = null;
}


