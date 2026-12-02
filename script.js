// Get the saved shopping bag count
let cartCount = Number(localStorage.getItem("cartCount")) || 0;

// Find and update the bag count
const cartDisplay = document.getElementById("cartCount");

if (cartDisplay) {
    cartDisplay.textContent = cartCount;
}

// Find all Add to Bag buttons
const addButtons = document.querySelectorAll(".add-btn");

// Add click functionality to each Add to Bag button
addButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        // Find the product card
        const product = button.closest(".product-card");

        if (!product) return;

        // Get the selected option
        const optionSelect = product.querySelector(".color-select");

        const selectedOption = optionSelect
            ? optionSelect.value
            : "Default";

        // Increase the bag count
        cartCount++;

        // Update the displayed count
        if (cartDisplay) {
            cartDisplay.textContent = cartCount;
        }

        // Save the count
        localStorage.setItem("cartCount", cartCount);

        // Show confirmation
        alert("Added to Bag! Selected option: " + selectedOption);
    });
});

// Demo order confirmation — this is OUTSIDE the Add to Bag function
const placeOrderBtn = document.getElementById("placeOrderBtn");

if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", function() {

        let savedCount = Number(localStorage.getItem("cartCount")) || 0;

        if (savedCount === 0) {
            alert("Your bag is empty. Please add a product first.");
            return;
        }

        alert("Thank you for shopping at Veil & Vogue! Your demo order has been placed successfully.");

        // Reset the bag count after the demo order
        cartCount = 0;
        localStorage.setItem("cartCount", 0);

        if (cartDisplay) {
            cartDisplay.textContent = 0;
        }
    });
}