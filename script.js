document.getElementById("taskInput").addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});
function toggleDarkMode(){
    document.body.classList.toggle("dark");
    let isDark=document.body.classList.contains("dark");
    localStorage.setItem("darkMode",isDark);
    document.getElementById("themeBtn").innerText=isDark? "Light Mode":"DarkMode";
}
function loadTheme(){
    let dark=localStorage.getItem("darkMode");
    if(dark==="true"){
        document.body.classList.add("dark");
    }
}
function updateCount(){
    let count = document.querySelectorAll("#taskList li").length;
    document.getElementById("taskCount").innerText = "Tasks: " + count;
}

function checkEmpty(){
    let list = document.getElementById("taskList");
    let items = list.querySelectorAll("li");

    if(items.length === 0){
        list.innerHTML = "<p>No tasks yet</p>";
    } else {
        let msg = list.querySelector("p");
        if(msg) msg.remove();
    }
}

function saveTasks(){
    let tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTask(task.text, task.completed));
    updateCount();
    checkEmpty();
}

function createTask(text, completed = false){
    let li = document.createElement("li");
    li.classList.add("card");
    li.appendChild(document.createTextNode(text));

    if(completed) li.classList.add("completed");

    let del = document.createElement("button");
    del.innerText = "Delete";
    del.className = "btn btn-danger";
    del.onclick = () => {
        li.remove();
        updateCount();
        checkEmpty();
        saveTasks();
    };

    let comp = document.createElement("button");
    comp.innerText = "Complete";
    comp.className = "btn btn-success";
    comp.onclick = () => {
        li.classList.toggle("completed");
        saveTasks();
    };

    li.appendChild(del);
    li.appendChild(comp);

    document.getElementById("taskList").appendChild(li);
}

function addTask(){
    let input = document.getElementById("taskInput").value.trim();
    if(input === "") return;

    createTask(input);
    document.getElementById("taskInput").value = "";

    updateCount();
    checkEmpty();
    saveTasks();
}

window.onload = ()=>{
    loadTheme();
    loadTasks();
}