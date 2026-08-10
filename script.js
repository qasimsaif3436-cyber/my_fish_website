document.addEventListener('DOMContentLoaded', () => {

    // 1. Interactive Form Submission
    const orderForm = document.getElementById('orderForm');

    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Fetch input values
            const nameInput = orderForm.querySelector('input[type="text"]');
            const phoneInput = orderForm.querySelector('input[type="tel"]');
            const fishSelect = orderForm.querySelector('select');
            const messageArea = orderForm.querySelector('textarea');

            const customerName = nameInput ? nameInput.value.trim() : 'Customer';
            const selectedFish = fishSelect ? fishSelect.value : 'Fresh Fish';

            // Confirmation notification
            alert(`Thank you ${customerName}!\n\nYour order request for "${selectedFish}" has been submitted to Raheela OceanHarvest.\nOur team will reach out to you shortly on your provided phone number.`);

            // Reset form fields after submission
            orderForm.reset();
        });
    }

    // 2. Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-links a, .hero-btns a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            if (targetId && targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 3. Dynamic Sticky Header Shadow
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });

});