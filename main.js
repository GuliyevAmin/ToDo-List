function addTask(){
    let taskText = document.getElementById("textInput").value;
    if(taskText === "") return;

    let li = document.createElement("li");
    li.innerHTML = `${taskText}<button class="deleteBtn" onclick="deleteTask(this)">Delete</button> `;

    document.getElementById("taskList").appendChild(li);
    document.getElementById("textInput").value = "";
}

function deleteTask(btn){
    btn.parentElement.remove();
}
