// Get all sound buttons and the random sound button
const soundButtons = document.querySelectorAll('.sound-button');
const randomButton = document.getElementById('random-sound');

// Play a specific sound
function playSound(fileName) {
    const audio = new Audio(`sounds/${fileName}`);
    audio.play();
}

// Add event listeners to each sound button
soundButtons.forEach(button => {
    button.addEventListener('click', () => {
        const soundFile = button.getAttribute('data-sound');
        playSound(soundFile);
    });
});

// Play a random sound
randomButton.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * soundButtons.length);
    const randomSound = soundButtons[randomIndex].getAttribute('data-sound');
    playSound(randomSound);
});