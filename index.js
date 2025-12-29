const input = document.getElementById("input")
const btn = document.getElementById("btn1")
const list = document.getElementById("list")
let index = 1



let surch = () => {
    if (input.value.trim() === "") {
        alert("Please enter some text")
        input.value = ""
        return
    } 
    let li = document.createElement("li")
    li.innerHTML = `     <span class="text">${index} - ${input.value}</span>  <i class="fas fa-edit edit" ></i>  <i class="fa-solid fa-xmark delete "    ></i>`
    li.style = ` list-style-type: none;`
    list.appendChild(li)
    input.value = ""
    index++;
}


list.addEventListener("click", (e) => {

    let li = e.target.parentElement;
    let textSpan = li.querySelector(".text");

    if (!textSpan) return;

    if (e.target.classList.contains("edit")) {
        input.value = textSpan.textContent.trim();
        input.focus();
        btn.style = " display : none"

        e.target.classList.replace("edit", "save");
        e.target.classList.replace("fa-edit", "fa-check");
    }

    else if (e.target.classList.contains("save")) {
        textSpan.textContent = input.value;
        input.value = "";
        btn.style = " display : block"

        e.target.classList.replace("save", "edit");
        e.target.classList.replace("fa-check", "fa-edit");
    }

    else if (e.target.classList.contains("delete")) {
        li.remove();
    }
});




