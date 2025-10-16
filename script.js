const text = document.getElementById('text');
const profile = document.getElementById('profile');
const grassLeft = document.getElementById('grass-left');
const grassRight = document.getElementById('grass-right');
const branchLeft = document.getElementById('branch-left');
const branchRight = document.getElementById('branch-right');

window.addEventListener('scroll', () => {
    const value = window.scrollY;

    // Move profile text slightly (optional)
    text.style.marginTop = value * 0.5 + 'px';

    // Grass parallax effect
    grassLeft.style.left = value * -0.3 + 'px';
    grassRight.style.left = value * 0.3 + 'px';
    let move = Math.min(value * 0.2, 50); // scale scroll movement
    branchLeft.style.left = (-50 + move) + '%';
    branchRight.style.right = (-50 + move) + '%';
});
