const noBtn = document.getElementById('noBtn');
const container = document.querySelector('.container');
const cuteGif = document.getElementById('cuteGif');

const catGif = 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif';
const puppyGif = 'https://media1.tenor.com/m/nFmqflCUvXQAAAAC/swing-dance-swing-your-hips.gif';

noBtn.addEventListener('click', function(e) {
    // Move button randomly
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const maxLeft = containerRect.width - btnRect.width;
    const maxTop = containerRect.height - btnRect.height;
    const left = Math.random() * maxLeft;
    const top = Math.random() * maxTop;
    noBtn.style.position = 'absolute';
    noBtn.style.left = left + 'px';
    noBtn.style.top = top + 'px';

    // Show only cat GIF
    cuteGif.src = catGif;
});

const yesBtn = document.getElementById('yesBtn');
yesBtn.addEventListener('click', function() {
    // Show only puppy GIF
    cuteGif.src = puppyGif;
});
