const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const gif = document.getElementById('gif');
const question = document.getElementById('question');
const subtext = document.getElementById('subtext');

// Function to move the "NO" button
function moveNoButton() {
    const maxX = window.innerWidth - noBtn.clientWidth;
    const maxY = window.innerHeight - noBtn.clientHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    // Change text and gif when they try to click NO
    gif.src = "https://media.tenor.com/0vK3d0Rye48AAAAi/sad-cat.gif"; // Sad Cat GIF
    question.innerText = "Are you sure? 🥺";
    subtext.innerText = "Look at these sad eyes... ";
}

// Mouse se hover karne par (Laptop/Desktop ke liye)
noBtn.addEventListener('mouseover', moveNoButton);
// Touch karne par (Mobile ke liye)
noBtn.addEventListener('touchstart', moveNoButton);

// "YES" button click karne par
yesBtn.addEventListener('click', () => {
    gif.src = "https://media.tenor.com/jOUjJ4V_x2wAAAAi/peach-cat-hug.gif"; // Happy Cat GIF
    question.innerText = "YAY! Thank You!";
    subtext.innerText = "tu jo mock bolegi , m dunga , thank you golu molu ";
    
    // Buttons ko hide kar do
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
});
