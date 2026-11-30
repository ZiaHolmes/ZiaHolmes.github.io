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
        if (section === 3) {
      groups[section - 1].textContent = String(numbers[section - 1]).padStart(4, '0');
    } else {
      groups[section - 1].textContent = String(numbers[section - 1]).padStart(3, '0');
    }
  }
});



