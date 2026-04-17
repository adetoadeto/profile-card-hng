const dateTag = document.querySelector(".date")
const timeTag = document.querySelector(".time")

const dateNow = new Date();

const date = dateNow.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "2-digit"
});

const time = dateNow.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
});

dateTag.textContent = date;
timeTag.textContent = time;
