let input = document.querySelector(".add input");
let addbtn = document.querySelector(".add button");
let ul = document.querySelector("#list");

addbtn.addEventListener("click", () => {
  let Task = input.value;
  if (Task === "") return;

  let li = document.createElement("li");
  li.innerText = Task;
  ul.append(li);
  input.value = "";

  let dltbtn = document.createElement("button");
  dltbtn.innerText = "Delete";

  dltbtn.addEventListener("click", () => {
    li.remove();
  });
  li.appendChild(dltbtn);
});
