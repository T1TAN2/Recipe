// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Mobile Navigation Menu --- */
    const menuButton = document.getElementById('mobile-menu-btn');
    const navList = document.getElementById('main-nav-list');

    if (menuButton && navList) {
        menuButton.addEventListener('click', () => {
            // Toggle a class on the nav list to show/hide it
            navList.classList.toggle('nav-open');

            // Optional: Change the hamburger icon to an "X"
            const icon = menuButton.querySelector('i');
            if (navList.classList.contains('nav-open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    /* --- 2. Recipe Page Functionality --- */
    
    // We only run this code if we find the 'print-recipe-btn'
    // This prevents errors on the homepage.
    const printButton = document.getElementById('print-recipe-btn');
    const saveButton = document.getElementById('save-recipe-btn');
    const ingredientList = document.getElementById('ingredient-list');

    // 2a. Print Recipe Button
    if (printButton) {
        printButton.addEventListener('click', () => {
            window.print(); // Triggers the browser's print dialog
        });
    }

    // 2b. Save Recipe Button (Toggles state)
    if (saveButton) {
        saveButton.addEventListener('click', () => {
            // Toggle the 'saved' class on the button itself
            saveButton.classList.toggle('saved');

            if (saveButton.classList.contains('saved')) {
                // Update text and icon when saved
                saveButton.innerHTML = '<i class="fas fa-check"></i> Saved!';
            } else {
                // Revert text and icon when un-saved
                saveButton.innerHTML = '<i class="fas fa-heart"></i> Save Recipe';
            }
        });
    }

    // 2c. Interactive Ingredient Checklist
    if (ingredientList) {
        // Get all <li> items inside the list
        const ingredients = ingredientList.querySelectorAll('li');

        ingredients.forEach(item => {
            // Add a click listener to each <li>
            item.addEventListener('click', () => {
                // Toggle a 'checked' class to strike-through the item
                item.classList.toggle('checked');
            });
        });
    }

});