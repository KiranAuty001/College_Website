// Contact form validation and success message

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const success = document.getElementById('contact-success');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        // Simple validation
        if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
            alert('Please fill in all fields.');
            return;
        }
        if (!validateEmail(email.value.trim())) {
            alert('Please enter a valid email address.');
            return;
        }
        // Show success message
        success.style.display = 'block';
        form.reset();
        setTimeout(() => {
            success.style.display = 'none';
        }, 4000);
    });

    function validateEmail(email) {
        // Simple email regex
        return /^\S+@\S+\.\S+$/.test(email);
    }
});
