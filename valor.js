// Waits for the HTML document to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get the HTML elements we will manipulate
    const priceSwitch = document.getElementById('price-switch');
    const monthlyCards = document.getElementById('monthly-cards');
    const yearlyCards = document.getElementById('yearly-cards');
    
    // Select all monthly and yearly add-on cards using their classes
    const monthlyAddons = document.querySelectorAll('.monthly-addon');
    const yearlyAddons = document.querySelectorAll('.yearly-addon');

    // Adds an event listener to the switch to detect clicks/changes
    priceSwitch.addEventListener('change', () => {
        // If the switch is checked, show the yearly plans and hide the monthly ones
        if (priceSwitch.checked) {
            monthlyCards.classList.add('hidden');
            yearlyCards.classList.remove('hidden');

            // Hide all monthly add-ons
            monthlyAddons.forEach(card => card.classList.add('hidden'));
            // Show all yearly add-ons
            yearlyAddons.forEach(card => card.classList.remove('hidden'));
        } else {
            // If it's not checked, show the monthly plans and hide the yearly ones
            monthlyCards.classList.remove('hidden');
            yearlyCards.classList.add('hidden');

            // Show all monthly add-ons
            monthlyAddons.forEach(card => card.classList.remove('hidden'));
            // Hide all yearly add-ons
            yearlyAddons.forEach(card => card.classList.add('hidden'));
        }
    });
});
