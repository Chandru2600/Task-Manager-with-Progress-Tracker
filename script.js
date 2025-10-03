const recognition = new webkitSpeechRecognition();
let reminders = [];

recognition.lang = 'en-US';
recognition.maxResults = 10;

recognition.onresult = event => {
  document.getElementById('reminder-text').value = event.results[0][0].transcript;
};

recognition.onstart = () => {
  document.getElementById('start-listening').classList.add('hide');
  document.getElementById('stop-listening').classList.remove('hide');
};

recognition.onend = () => {
  document.getElementById('start-listening').classList.remove('hide');
  document.getElementById('stop-listening').classList.add('hide');
};

document.getElementById('start-listening').addEventListener('click', () => {
  recognition.start();
});

document.getElementById('stop-listening').addEventListener('click', () => {
  recognition.stop();
});

document.getElementById('add-reminder').addEventListener('click', () => {
  const reminderText = document.getElementById('reminder-text').value.trim();
  const priority = document.getElementById('priority').value;
  if (reminderText) {
    const reminder = { text: reminderText, priority, status: 'pending' };
    reminders.push(reminder);
    displayReminders(reminders);
    document.getElementById('reminder-text').value = '';
  }
});

function displayReminders(remindersToDisplay) {
  const remindersList = document.getElementById('reminders');
  remindersList.innerHTML = '';
  remindersToDisplay.forEach(reminder => {
    const reminderElement = document.createElement('li');
    reminderElement.classList.add('reminder');
    reminderElement.innerHTML = `
      <span>${reminder.text}</span>
      <span style="font-size: 12px; margin-left:0px; color: #888;">
        (${reminder.priority.charAt(0).toUpperCase() + reminder.priority.slice(1)} Priority)
      </span>
      <button class="complete">Completed</button>
      <button class="delete">Delete</button>
    `;
    remindersList.appendChild(reminderElement);
  });
}

document.getElementById('reminders').addEventListener('click', event => {
  if (event.target.classList.contains('delete')) {
    const reminderElement = event.target.parentNode;
    reminders = reminders.filter(reminder => reminder.text !== reminderElement.querySelector('span').textContent);
    displayReminders(reminders);
  } else if (event.target.classList.contains('complete')) {
    const reminderElement = event.target.parentNode;
    const reminderText = reminderElement.querySelector('span').textContent;
    const reminder = reminders.find(rem => rem.text === reminderText);
    reminder.status = 'completed';
    displayReminders(reminders);
  }
});

document.getElementById('show-all').addEventListener('click', () => displayReminders(reminders));
document.getElementById('show-pending').addEventListener('click', () => displayReminders(reminders.filter(rem => rem.status === 'pending')));
document.getElementById('show-completed').addEventListener('click', () => displayReminders(reminders.filter(rem => rem.status === 'completed')));
