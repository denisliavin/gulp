document.addEventListener('DOMContentLoaded', function() {
    console.log('Docker + Gulp + BrowserSync is working!');

    // Example interactive element
    const heading = document.querySelector('h1');
    heading.addEventListener('click', function() {
        this.style.color = this.style.color === 'red' ? '#3498db' : 'red';
    });
});