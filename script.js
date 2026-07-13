const head = document.getElementById("title");
const not = document.getElementById("text");
document.getElementById("add").addEventListener("click", check);
if (!localStorage.getItem("boxId")) {
  localStorage.setItem("boxId", "0");
}
if (!localStorage.getItem("notes")) {
  localStorage.setItem("notes", JSON.stringify([]));
}
function display() {
  const container = document.getElementById("container");
  let notes = JSON.parse(localStorage.getItem("notes"));
  container.innerHTML = notes
  .map(
    (m) => `
      <div class = "box" id=${m.id} style="background-color:#FFFFFF">
      <div class = "title">${m.title}</div>
      <div class="text">${m.content}</div>
      <div class="bottom">
      <button onclick="edit(${m.id})" class="edit">Edit</button>
      <button onclick="del(${m.id})" class="del">Delete</button>
      </div>
      </div>`,
    )
    .join("");
  }
  display();
  function validateTitle(){
    let title = head.value.trim();
    if(title.length < 2){
      return false;
    }
    else{
      return true;
    }
  }
  function validateText(){
    let text = head.value.trim();
    if(text.length < 2){
      return false;
    }
    else{
      return true;
    }
  }
  function validateInput(){
    let okTitle = validateTitle();
    let okText = validateText();
    return okTitle && okText;
  }
  function check() {
  if(!validateInput()){
    return;
  }
  else{adding
    adding();
  }
}


let editId = null;
function adding() {
  if (editId === null) {
    save();
  } else {
    edited();
  }
}

function save() {
  let title = head.value;
  let content = not.value;
  // let background = document.querySelector(
  //   "input[name=background_color]:checked",
  // );
  let boxId = Number(localStorage.getItem("boxId"));
  if (content === "" || title === "") {
    alert("Enter values");
    return;
  }

  const note = {
    id: ++boxId,
    title: title,
    content: content,
    // background: background.value,
  };
  let notes = JSON.parse(localStorage.getItem("notes"));
  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));
  head.value = "";
  not.value = "";
  // background.checked = false;
  localStorage.setItem("boxId", String(boxId));
  display();
}

document.getElementById("delete").addEventListener("click", empty);

function empty() {
  localStorage.setItem("notes", JSON.stringify([]));
  localStorage.setItem("boxId", "0");
  display();
}

function edit(id) {
  let notes = JSON.parse(localStorage.getItem("notes"));
  const asdf = notes.find((m) => m.id === id);
  head.value = asdf.title;
  not.value = asdf.content;
  // document.getElementById(asdf.background).checked = true;
  editId = id;
  document.getElementById("add").innerHTML = "Update";
}
function edited() {
  let notes = JSON.parse(localStorage.getItem("notes"));
  const cde = notes.find((m) => m.id === editId);
  cde.title = head.value;
  cde.content = not.value;
  // let background = document.querySelector(
  // "input[name=background_color]:checked",
  // );
  // cde.background = background.value;
  editId = null;
  localStorage.setItem("notes", JSON.stringify(notes));
  head.value = "";
  not.value = "";
  // background.checked = false;
  document.getElementById("add").innerHTML = "Add";
  display();
}

function del(id) {
  let notes = JSON.parse(localStorage.getItem("notes"));
  const asd = notes.filter((m) => m.id != id);
  localStorage.setItem("notes", JSON.stringify(asd));
  display();
}