const head = document.getElementById("title");
const not = document.getElementById("text");

document.getElementById("add").addEventListener("click", add);
function add(){
    let title = head.value;
    let note = not.value;
    console.log(title);
    console.log(note);
    document.getElementById("heading").innerHTML = title;
    document.getElementById("content").innerHTML = note;
    head.value = "";
    not.value = "";
} 