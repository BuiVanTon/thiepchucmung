const addNotiBtn = document.getElementById("add-noti-btn");
const notiContainer = document.getElementById("notification-container")

function addNoti(message) {
    const noti = document.createElement("div");
    noti.classList.add("noti");
    noti.innerHTML = ` <div class="icon"><i class="fa-regular fa-face-smile-beam"></i></div>
            <div class="message"><span>${message}</span></div>`

    
    notiContainer.appendChild(noti)
    setTimeout(() => {
        noti.classList.add("remove");

        setTimeout(() => {noti.remove()}, 1000)
    }, 2500)
}

addNotiBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addNoti("Hello World!")
})