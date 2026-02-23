const form = document.forms["event"];
const dialog = document.querySelector(".dialog-with-backdrop");
const dialogButton = document.querySelector(".dialog-with-backdrop button");
const invitation = document.querySelector(".invitation-letter");

const eventName = document.querySelector(".invitation-letter .name");
const eventDate = document.querySelector(".invitation-letter .date");
const eventStartTime = document.querySelector(".invitation-letter .time .from");
const eventEndTime = document.querySelector(".invitation-letter .time .to");
const eventDescription = document.querySelector(
  ".invitation-letter .description",
);
const eventLocation = document.querySelector(".invitation-letter .location");

dialogButton.addEventListener("click", () => dialog.classList.add("hidden"));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = {
    name: e.target.name.value,
    date: e.target.date.value,
    startTime: e.target.startTime.value,
    endTime: e.target.endTime.value,
    description: e.target.description.value,
    location: e.target.location.value,
  };

  for (const data in formData) {
    if (formData[data] === "") {
      dialog.classList.remove("hidden");
      return;
    }
  }

  form.classList.add("hidden");
  const body = document.querySelector("body");
  body.style.backgroundColor = "white";
  body.style.background = "none";

  invitation.classList.remove("hidden");

  eventName.innerText = formData.name;
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  function formatAMPM(date) {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; 
    minutes = minutes < 10 ? "0" + minutes : minutes;
    let strTime = `${hours}:${minutes} ${ampm}`;
    return strTime;
  }

  let dateTime = new Date(`${formData.date}T${formData.startTime}:00`);

  eventDate.innerText = dateTime.toLocaleDateString(undefined, options);
  eventStartTime.innerText = formatAMPM(dateTime);

  dateTime = new Date(`${formData.date}T${formData.endTime}:00`);
  eventEndTime.innerText = formatAMPM(dateTime);

  eventDescription.innerText = formData.description;
  eventLocation.innerText = formData.location;
});
