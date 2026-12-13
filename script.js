const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const okBtn = document.getElementById("okBtn");
const overlay = document.getElementById("overlay");

function openModal(){
    overlay.classList.add("show");
    closeBtn.focus();
}

function closeModal(){
    overlay.classList.remove("show");
    openBtn.focus();
}

openBtn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);
okBtn.addEventListener("click", closeModal);

overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
})

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("show")){
        closeModal();
    }
})