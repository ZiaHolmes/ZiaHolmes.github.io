const knob = document.getElementById('knob');
console.log(knob);
const tune = document.getElementById('tune');
console.log(tune);
const needle = document.getElementById('needle');
console.log(needle);
const saveSwitch = document.getElementById('saveSwitch');
console.log(saveSwitch);
const resetSwitch = document.getElementById('resetSwitch');
console.log(resetSwitch);
const randomSwitch = document.getElementById('randomSwitch');
console.log(randomSwitch);
let section = 1;
const groups = document.querySelectorAll('.group');
let numbers = [0, 0, 0];
let dragging = false; 
let lastAngle = 0;    
let knobAngle = 0;

function getAngle(event) {
  const box = knob.getBoundingClientRect();
  const centerX = box.left + box.width / 2;
  const centerY = box.top + box.height / 2;
  return Math.atan2(event.clientY - centerY, event.clientX - centerX) * 180 / Math.PI;
}

tune.addEventListener('click', function () {
  section = section + 1;
  if (section > 3) {
    section = 1;
  }

  if (section === 1) {
    tune.style.setProperty('--tune-angle', '-45deg');
  }
    if (section === 2) {
    tune.style.setProperty('--tune-angle', '0deg');
  }
    if (section === 3) {
    tune.style.setProperty('--tune-angle', '45deg');
  }

  groups[0].classList.remove('is-active');  
  groups[1].classList.remove('is-active');  
  groups[2].classList.remove('is-active');  
  groups[section - 1].classList.add('is-active');

  if (section === 3) {
    needle.style.setProperty('--pos', numbers[section - 1] / 9999 * 100 + '%');
  } else {
    needle.style.setProperty('--pos', numbers[section - 1] / 999 * 100 + '%');
  }

  console.log(section);
});

knob.addEventListener('pointerdown', function (event) {
  dragging = true;
  lastAngle = getAngle(event);
});

document.addEventListener('pointerup', function () {
  dragging = false;
});

document.addEventListener('pointermove', function (event) {
  if (dragging === true) {
    let angle = getAngle(event);
    let change = angle - lastAngle;

    if (change > 180) {
      change = change - 360;
    }
    if (change < -180) {
      change = change + 360;
    }

    if (change > 0) {
      numbers[section - 1] = numbers[section - 1] + 1;
    }
    if (change < 0) {
      numbers[section - 1] = numbers[section - 1] - 1;
    }

    lastAngle = angle;
    knobAngle = knobAngle + change;
    knob.style.setProperty('--angle', knobAngle + 'deg');

    if (numbers[section - 1] < 0) {
      numbers[section - 1] = 0;
    }

    if (section === 3) {
      if (numbers[section - 1] > 9999) {
        numbers[section - 1] = 9999;
      }
    } else {
      if (numbers[section - 1] > 999) {
        numbers[section - 1] = 999;
      }
    }

    if (section === 3) {
      groups[section - 1].textContent = String(numbers[section - 1]).padStart(4, '0');
      needle.style.setProperty('--pos', numbers[section - 1] / 9999 * 100 + '%');
    } else {
      groups[section - 1].textContent = String(numbers[section - 1]).padStart(3, '0');
      needle.style.setProperty('--pos', numbers[section - 1] / 999 * 100 + '%');
    }
  }
});

resetSwitch.addEventListener('click', function () {
  resetSwitch.setAttribute('aria-pressed', 'true');
  setTimeout(function () {
    resetSwitch.setAttribute('aria-pressed', 'false');
  }, 200);

  numbers = [0, 0, 0];

  groups[0].textContent = '000';
  groups[1].textContent = '000';
  groups[2].textContent = '0000';

  needle.style.setProperty('--pos', '0%');
});

randomSwitch.addEventListener('click', function () {
  randomSwitch.setAttribute('aria-pressed', 'true');
  setTimeout(function () {
    randomSwitch.setAttribute('aria-pressed', 'false');
  }, 200);

  numbers[0] = Math.floor(Math.random() * 1000);
  numbers[1] = Math.floor(Math.random() * 1000);
  numbers[2] = Math.floor(Math.random()*10000)

  groups[0].textContent = String(numbers[0]).padStart(3, '0');
  groups[1].textContent = String(numbers[1]).padStart(3, '0');
  groups[2].textContent = String(numbers[2]).padStart(4, '0');

  if (section === 3) {
    needle.style.setProperty('--pos', numbers[section - 1] / 9999 * 100 + '%');
  } else {
    needle.style.setProperty('--pos', numbers[section - 1] / 999 * 100 + '%');
  }
});

// submit: press the button in, then show the number in an alert
saveSwitch.addEventListener('click', function () {
  saveSwitch.setAttribute('aria-pressed', 'true');

  // wait a moment so the button is drawn pressed in before the alert pops up
  setTimeout(function () {
    alert('Phone number submitted: ' + groups[0].textContent + '-' + groups[1].textContent + '-' + groups[2].textContent);
    saveSwitch.setAttribute('aria-pressed', 'false');
  }, 100);
});

// start on a random number, so the user has to turn it to their own number
numbers[0] = Math.floor(Math.random() * 1000);
numbers[1] = Math.floor(Math.random() * 1000);
numbers[2] = Math.floor(Math.random() * 10000);

groups[0].textContent = String(numbers[0]).padStart(3, '0');
groups[1].textContent = String(numbers[1]).padStart(3, '0');
groups[2].textContent = String(numbers[2]).padStart(4, '0');

needle.style.setProperty('--pos', numbers[0] / 999 * 100 + '%');


