const emailInput = document.getElementById('email');
const passInput = document.getElementById('pass');
const pupilLeft = document.querySelector('.pupil-left');
const pupilRight = document.querySelector('.pupil-right');
const ears = document.querySelectorAll('.dog-ear-left, .dog-ear-right');
const tail = document.querySelector('.dog-tail');

// Email focus - dog looks curious
emailInput.addEventListener('focus', () => {
    pupilLeft.style.transform = 'translateX(6px)';
    pupilRight.style.transform = 'translateX(-6px)';
    ears.forEach((ear, index) => {
        ear.style.transform = index === 0 ? 'rotate(-30deg)' : 'rotate(30deg)';
    });
});

// Password focus - dog looks serious
passInput.addEventListener('focus', () => {
    pupilLeft.style.cssText = 'left: 12px; top: 12px; transform: scale(1.1);';
    pupilRight.style.cssText = 'right: 12px; top: 12px; transform: scale(1.1);';
    tail.style.animation = 'none';
    tail.style.transform = 'rotate(10deg)';
});

// Blur handlers
[emailInput, passInput].forEach(input => {
    input.addEventListener('blur', () => {
        resetEyes();
        resetEars();
        resetTail();
    });
});

function resetEyes() {
    pupilLeft.style.cssText = 'top: 8px; left: 8px; transform: none;';
    pupilRight.style.cssText = 'top: 8px; right: 8px; transform: none;';
}

function resetEars() {
    ears[0].style.transform = 'rotate(-20deg)';
    ears[1].style.transform = 'rotate(20deg)';
}

function resetTail() {
    tail.style.animation = 'wag 2s infinite ease-in-out';
    tail.style.transform = 'rotate(30deg)';
}

// Form submit
document.querySelector('.login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login successful! 🐶');
});