const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

function renderCalendar(month, year) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let calendar = "Su Mo Tu We Th Fr Sa\n";
  let date = 1;
  for (let i = 0; i < 6; i++) {
    let row = "";
    for (let j = 0; j < 7; j++) {
      if (i === 0 && j < firstDay) {
        row += "   ";
      } else if (date > daysInMonth) {
        break;
      } else {
        if (
          date === today.getDate() &&
          month === today.getMonth() &&
          year === today.getFullYear()
        ) {
          row += `%c${date.toString().padStart(2, " ")}`;
        } else {
          row += date.toString().padStart(2, " ");
        }
        row += " ";
        date++;
      }
    }
    calendar += row.trimEnd() + "\n";
    if (date > daysInMonth) break;
  }
  document.getElementById("calendar").textContent = calendar;
  document.getElementById("monthYear").textContent = `${monthNames[month]} ${year}`;
}

document.getElementById("prevMonth").onclick = function () {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar(currentMonth, currentYear);
};
document.getElementById("nextMonth").onclick = function () {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar(currentMonth, currentYear);
};

renderCalendar(currentMonth, currentYear);
