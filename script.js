document.getElementById('contactForm').addEventListener('submit', function(e) {
    let valid = true;

    // Full Name validation
    const name = document.getElementById('fullName').value.trim();
    if (name === '') {
        document.getElementById('nameError').textContent = 'Full Name is required.';
        valid = false;
    } else {
        document.getElementById('nameError').textContent = '';
    }

    // Email validation
    const email = document.getElementById('email').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        document.getElementById('emailError').textContent = 'Email is required.';
        valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById('emailError').textContent = 'Enter a valid email address.';
        valid = false;
    } else {
        document.getElementById('emailError').textContent = '';
    }

    // Subject validation
    const subject = document.getElementById('subject').value.trim();
    if (subject === '') {
        document.getElementById('subjectError').textContent = 'Subject is required.';
        valid = false;
    } else {
        document.getElementById('subjectError').textContent = '';
    }

    // Message validation
    const message = document.getElementById('message').value.trim();
    if (message === '') {
        document.getElementById('messageError').textContent = 'Message is required.';
        valid = false;
    } else {
        document.getElementById('messageError').textContent = '';
    }

    if (!valid) {
        e.preventDefault();
    } else {
        e.preventDefault();
        document.getElementById('contactForm').style.display = 'none';
        document.getElementById('successCard').style.display = 'flex';
    }
        });