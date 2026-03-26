
document.getElementById("subjectInput").addEventListener("keydown",function(e){
 if(e.key==="Enter"){
    addSubject();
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
function saveSubjects(){
    let data = [];
    document.querySelectorAll("#subjectList li").forEach(li => {
        data.push({
            name: li.dataset.name,
            present: parseInt(li.dataset.p),
            absent: parseInt(li.dataset.a)
        });
    });
    localStorage.setItem("subjects", JSON.stringify(data));
}

function loadSubjects(){
    let data = JSON.parse(localStorage.getItem("subjects")) || [];
    data.forEach(s => createSubject(s.name, s.present, s.absent));
}

function createSubject(name, p = 0, a = 0){
    let li = document.createElement("li");
    li.classList.add("card");

    li.dataset.name = name;
    li.dataset.p = p;
    li.dataset.a = a;

    let title = document.createElement("strong");
    title.innerText = name;

    let stats = document.createElement("p");
    let warning = document.createElement("p");

    function update(){
    let total = p + a;
    let percent = total === 0 ? 0 : ((p / total) * 100).toFixed(1);

    stats.innerText = `P:${p} A:${a} | ${percent}%`;

    let neededText = "";

    if(total > 0){
        let x = Math.ceil((0.75 * total - p) / 0.25);

        if(percent >= 75){
            neededText = "Attendance above 75%";
            warning.className = "good";
        } else {
            neededText = `You need to attend ${x} more classes to reach 75%`;
            warning.className = "warning";
        }
    }

    warning.innerText = neededText;

    li.dataset.p = p;
    li.dataset.a = a;

    saveSubjects();
    }

    let presentBtn = document.createElement("button");
    presentBtn.innerText = "Present";
    presentBtn.className = "btn btn-success";
    presentBtn.onclick = () => { p++; update(); };

    let absentBtn = document.createElement("button");
    absentBtn.innerText = "Absent";
    absentBtn.className = "btn btn-danger";
    absentBtn.onclick = () => { a++; update(); };
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "btn btn-delete";

    deleteBtn.onclick = () => {
    li.remove();
    saveSubjects();
};

    li.append(title, document.createElement("br"), presentBtn, absentBtn, deleteBtn ,stats, warning);
    document.getElementById("subjectList").appendChild(li);
    

    update();
}

function addSubject(){
    let input = document.getElementById("subjectInput");
    let name = input.value.trim();
    if(name === "") return;

    createSubject(name);
    input.value = "";
}

window.onload = ()=>{
    loadTheme();
    loadSubjects();
}