document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion Logic
    const faqBtns = document.querySelectorAll('.faq-btn');

    faqBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.nextElementSibling;
            const icon = btn.querySelector('i');
            
            // Toggle current content
            if (content.style.maxHeight) {
                // Close
                content.style.maxHeight = null;
                icon.style.transform = 'rotate(0deg)';
                btn.parentElement.classList.remove('border-primary');
                btn.parentElement.classList.add('border-gray-800');
            } else {
                // Close all other accordions
                document.querySelectorAll('.faq-content').forEach(otherContent => {
                    otherContent.style.maxHeight = null;
                });
                document.querySelectorAll('.faq-btn i').forEach(otherIcon => {
                    otherIcon.style.transform = 'rotate(0deg)';
                });
                document.querySelectorAll('.faq-item').forEach(item => {
                    item.classList.remove('border-primary');
                    item.classList.add('border-gray-800');
                });

                // Open clicked
                content.style.maxHeight = content.scrollHeight + "px";
                icon.style.transform = 'rotate(180deg)';
                btn.parentElement.classList.add('border-primary');
                btn.parentElement.classList.remove('border-gray-800');
            }
        });
    });

    // Countdown Timer Logic
    let time = 2 * 3600 + 45 * 60 + 30; // 2 hours, 45 minutes, 30 seconds
    const elHours = document.getElementById('timer-hours');
    const elMinutes = document.getElementById('timer-minutes');
    const elSeconds = document.getElementById('timer-seconds');

    if (elHours && elMinutes && elSeconds) {
        setInterval(() => {
            if (time > 0) time--;
            
            const h = Math.floor(time / 3600);
            const m = Math.floor((time % 3600) / 60);
            const s = time % 60;
            
            elHours.textContent = h.toString().padStart(2, '0');
            elMinutes.textContent = m.toString().padStart(2, '0');
            elSeconds.textContent = s.toString().padStart(2, '0');
        }, 1000);
    }
});
