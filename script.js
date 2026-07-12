const head = document.getElementById("title");
const not = document.getElementById("text");
document.getElementById("add").addEventListener("click", save);
let boxId = Number(localStorage.getItem("boxId")) || 0;
let notes = JSON.parse(localStorage.getItem("notes")) || [];
display();
function save(){
    console.log("dfa");
    let title = head.value;
    let content = not.value;
    const note = {
        "id":boxId,
        "title":title,
        "content":content
    }
    notes.push(note);
    console.log(notes)
    localStorage.setItem("notes", JSON.stringify(notes));
    head.value = "";
    not.value = "";  

    boxId++;
    console.log(boxId)

    display();
} 

function display(){
    const container = document.getElementById("container");
    container.innerHTML = notes.map((m)=> `
       <div class = "box">
            <div class = "title">${m.title}</div>
            <div class="text">${m.content}</div>
        </div>`).join("");
}

document.getElementById("delete").addEventListener("click", empty);

function empty(){
    notes = [];
    localStorage.setItem("notes",JSON.stringify(notes));
    display();
}
