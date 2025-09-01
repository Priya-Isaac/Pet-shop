// Example interactivity: smooth scroll to sections & simple cart/adopt alert
document.addEventListener('DOMContentLoaded', function() {
    // "Add to Cart" buttons
    document.querySelectorAll('.product-info button').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Added to cart!');
        });
    });
    // "Adopt Me" buttons
    document.querySelectorAll('.adopt-info button').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('A team member will contact you soon about adoption!');
        });
    });
    // Footer subscribe button (simple validation)
    document.querySelector('.footer-links form').addEventListener('submit', function(e) {
        e.preventDefault();
        let email = this.querySelector('input[type="email"]').value;
        if(email && email.includes('@')){
            alert("Thank you! You'll get special offers in your inbox.");
            this.reset();
        }else{
            alert("Please enter a valid email address.");
        }
    });
    // "View More" button for health tips
    document.querySelector('.view-more').addEventListener('click', function() {
        alert('More health tips coming soon!');
    });
});
const petToggle = document.getElementById('petToggle');
    const dogCards = document.getElementById('dogCards');
    const catCards = document.getElementById('catCards');
    let isDog = true;

    petToggle.addEventListener('click', () => {
      isDog = !isDog;
      petToggle.classList.toggle('cat');
      if (isDog) {
        dogCards.style.display = 'flex';
        catCards.style.display = 'none';
      } else {
        dogCards.style.display = 'none';
        catCards.style.display = 'flex';
      }
    });