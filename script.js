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
    .map((m) => {
      let dateTime = m.dateTime.split(",");
      console.log(dateTime);
      return `
    <div class="box bg_color" id="${m.id}">
      <div class="header">
      ${dateTime[0].trim()}
      <div class="edit-del">
        <img
          class="edit"
          src="edit.png"
          alt="Edit"
          onclick="edit(${m.id})"
          height="15px"
          width="15px"
        /><img
          class="del"
          src="delete.png"
          alt="Del"
          onclick="del(${m.id})"
          height="15px"
          width="15px"
        />
      </div>
    </div>
    <div class="title">${m.title}</div>
    <div class="text">${m.content}</div>
    <div class="bottom">
      <div class="time">${dateTime[1].trim()}</div>
    </div>
  </div>`;
    })
    .join("");
}
display();
function validateTitle() {
  let title = head.value.trim();
  if (title.length < 2) {
    return false;
  } else {
    return true;
  }
}
function validateText() {
  let text = not.value.trim();
  if (text.length < 2) {
    return false;
  } else {
    return true;
  }
}
function validateInput() {
  let okTitle = validateTitle();
  let okText = validateText();
  return okTitle && okText;
}
function check() {
  if (!validateInput()) {
    return;
  } else {
    adding;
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
  let boxId = Number(localStorage.getItem("boxId"));

  const note = {
    id: ++boxId,
    title: title,
    content: content,
    dateTime: (new Date()).toLocaleString(),
  };
  let notes = JSON.parse(localStorage.getItem("notes"));
  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));
  head.value = "";
  not.value = "";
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
  editId = id;
  document.getElementById("add").innerHTML = "Update";
}
function edited() {
  let notes = JSON.parse(localStorage.getItem("notes"));
  const cde = notes.find((m) => m.id === editId);
  cde.title = head.value;
  cde.content = not.value;
  cde.dateTime = (new Date()).toLocaleString();
  editId = null;
  localStorage.setItem("notes", JSON.stringify(notes));
  head.value = "";
  not.value = "";
  document.getElementById("add").innerHTML = "Add";
  display();
}

function del(id) {
  let notes = JSON.parse(localStorage.getItem("notes"));
  const asd = notes.filter((m) => m.id != id);
  localStorage.setItem("notes", JSON.stringify(asd));
  display();
}
