
let data=JSON.parse(localStorage.getItem("data")||"[]");
let editIndex=-1;

function show(id){
document.querySelectorAll("section").forEach(s=>s.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function grade(a){
if(a>=80)return "A";
if(a>=70)return "B";
if(a>=60)return "C";
if(a>=50)return "D";
return "F";
}

function status(a){
return a>=50?"Pass":"Fail";
}

function save(){

let name=document.getElementById("name").value.trim();
let marks=[
parseFloat(m1.value),
parseFloat(m2.value),
parseFloat(m3.value),
parseFloat(m4.value),
parseFloat(m5.value),
parseFloat(m6.value),
parseFloat(m7.value)
];

if(!name||marks.some(isNaN)) return alert("Fill all fields");

let avg=marks.reduce((a,b)=>a+b,0)/7;

let student={name,marks,avg};

if(editIndex==-1){
data.push(student);
}else{
data[editIndex]=student;
editIndex=-1;
}

localStorage.setItem("data",JSON.stringify(data));
render();

document.querySelectorAll("input").forEach(i=>i.value="");
}

function render(){

data.sort((a,b)=>b.avg-a.avg);

let html="",rank="<ol>";
let total=0,pass=0;

data.forEach((s,i)=>{
if(s.avg>=50)pass++;
total+=s.avg;

html+=`
<tr>
<td>${i+1}</td>
<td>${s.name}</td>
<td>${s.avg.toFixed(2)}</td>
<td>${grade(s.avg)}</td>
<td>${status(s.avg)}</td>
<td>
<button class="action" onclick="view(${i})">View</button>
<button class="edit" onclick="editStudent(${i})">Edit</button>
<button class="delete" onclick="deleteStudent(${i})">Delete</button>
</td>
</tr>`;

rank+=`<li>${s.name} (${s.avg.toFixed(2)})</li>`;
});

rank+="</ol>";

document.getElementById("body").innerHTML=html;
document.getElementById("rank").innerHTML=rank;

document.getElementById("total").innerText=data.length;
document.getElementById("avg").innerText=data.length?(total/data.length).toFixed(2):0;
document.getElementById("top").innerText=data[0]?data[0].name:"None";
document.getElementById("pass").innerText=data.length?Math.round(pass/data.length*100)+"%":"0%";

document.getElementById("rtotal").innerText=data.length;
document.getElementById("rpass").innerText=pass;
document.getElementById("rfail").innerText=data.length-pass;
}

function view(i){
let s=data[i];
let subjects=["JavaScript","Graphics","Web","Game","Project","math","UI/UX"];
let html="<h3>"+s.name+"</h3><ul>";

s.marks.forEach((m,index)=>{
html+="<li>"+subjects[index]+": "+m+"</li>"; 
});

html+="</ul>";
html+="<p>Average: "+s.avg.toFixed(2)+"</p>";
html+="<p>Grade: "+grade(s.avg)+"</p>";

document.getElementById("detailsBox").innerHTML=html;
show("details");
}

function editStudent(i){
let s=data[i];

name.value=s.name;
m1.value=s.marks[0];
m2.value=s.marks[1];
m3.value=s.marks[2];
m4.value=s.marks[3];
m5.value=s.marks[4];
m6.value=s.marks[5];
m7.value=s.marks[6];

editIndex=i;
show("students");
}

function deleteStudent(i){
if(confirm("Delete this student?")){
data.splice(i,1);
localStorage.setItem("data",JSON.stringify(data));
render();
}
}

render();