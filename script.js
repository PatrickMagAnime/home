document.addEventListener('DOMContentLoaded', () => {
    const textElement = document.querySelector('.typewriter-text');
    if (!textElement) return; // Guard: falls das Element nicht existiert

    const textToType = "Student @ HTL Donaustadt";
    textElement.textContent = "";

    let i = 0;

    function typeWriter() {
        try {
            if (i < textToType.length) {
                textElement.textContent += textToType.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Wenn fertig getippt, füge den HTML Span für die Farbe wieder hinzu
                textElement.innerHTML = 'Student @ <span class="highlight">HTL Donaustadt</span>';
            }
        } catch (err) {
            console.error('Typewriter error:', err);
        }
    }

    typeWriter();
});
