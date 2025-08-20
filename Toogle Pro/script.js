const toggles = document.querySelectorAll('.toggle-container');

toggles.forEach(container => {
    const checkbox = container.querySelector('input[type="checkbox"]');
    const label = container.querySelector('.label-text');

    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            label.textContent = 'ON';
        } else {
            label.textContent = 'OFF';
        }
    });
});