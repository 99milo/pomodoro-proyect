let workMinutes = 25;
let breakMinutes = 5;
let secondsLeft = workMinutes * 60;
let timer;
let isWorkTime = true;
const alarmSound = new Audio('alarm.mp3');


function startTimer() {
  clearInterval(timer);
  timer = setInterval(updateTimer, 1000);
}

function resetTimer() {
  clearInterval(timer);
  isWorkTime = true;
  updateTimes();
  secondsLeft = workMinutes * 60;
  updateDisplay();
  document.getElementById('timer-label').innerText = 'Trabajo';
}

function updateTimes() {
  workMinutes = parseInt(document.getElementById('work-minutes').value) || 25;
  breakMinutes = parseInt(document.getElementById('break-minutes').value) || 5;
}

function updateTimer() {
  if (secondsLeft <= 0) {
    alarmSound.play();
    isWorkTime = !isWorkTime;
    secondsLeft = (isWorkTime ? workMinutes : breakMinutes) * 60;
    document.getElementById('timer-label').innerText = isWorkTime ? 'Trabajo' : 'Descanso';
  } else {
    secondsLeft--;
  }
  updateDisplay();
}

function updateDisplay() {
  const min = Math.floor(secondsLeft / 60);
  const sec = secondsLeft % 60;
  document.getElementById('time').innerText = `${min}:${sec.toString().padStart(2, '0')}`;
}

// TAREAS
function addTask() {
  const input = document.getElementById('task-input');
  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement('li');
  li.textContent = text;
  li.onclick = () => li.classList.toggle('checked');

  const deleteBtn = document.createElement('button');
  deleteBtn.innerText = '❌';
  deleteBtn.onclick = (e) => {
    e.stopPropagation();
    li.remove();
  };

  li.appendChild(deleteBtn);
  document.getElementById('task-list').appendChild(li);
  input.value = "";
}