// Party Fever 38° - Checkout JavaScript

// Global variables
let ticketQuantities = {
    'early-bird': 0,
    'general': 0,
    'vip': 0
};

let ticketPrices = {
    'early-bird': 15,
    'general': 20,
    'vip': 35
};

let selectedPaymentMethod = 'card';

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCheckout();
    initializePaymentMethods();
    initializeFormValidation();
    initializeAnimations();
});

// Initialize checkout functionality
function initializeCheckout() {
    // Add event listeners to ticket options
    document.querySelectorAll('.ticket-option').forEach(option => {
        option.addEventListener('click', function() {
            // Don't select if no quantity is set
            const ticketType = this.dataset.ticketType;
            if (ticketQuantities[ticketType] === 0) {
                // Auto-select 1 ticket if none selected
                changeQuantity(ticketType, 1);
            }
            updateTicketSelection();
        });
    });
    
    // Initialize card number formatting
    document.getElementById('cardNumber').addEventListener('input', formatCardNumber);
    document.getElementById('expiryDate').addEventListener('input', formatExpiryDate);
    
    // Update order summary initially
    updateOrderSummary();
}

// Change ticket quantity
function changeQuantity(ticketType, change) {
    const currentQuantity = ticketQuantities[ticketType];
    const maxQuantity = parseInt(document.querySelector(`[data-ticket-type="${ticketType}"]`).dataset.max);
    const newQuantity = Math.max(0, Math.min(maxQuantity, currentQuantity + change));
    
    ticketQuantities[ticketType] = newQuantity;
    document.getElementById(`quantity-${ticketType}`).textContent = newQuantity;
    
    // Disable/enable buttons based on quantity
    const minusBtn = document.querySelector(`[data-ticket-type="${ticketType}"] .quantity-btn:first-child`);
    const plusBtn = document.querySelector(`[data-ticket-type="${ticketType}"] .quantity-btn:last-child`);
    
    minusBtn.disabled = newQuantity === 0;
    plusBtn.disabled = newQuantity === maxQuantity;
    
    // Update ticket option appearance
    updateTicketSelection();
    updateOrderSummary();
    validateForm();
    
    // Animate quantity change
    anime({
        targets: `#quantity-${ticketType}`,
        scale: [1.2, 1],
        duration: 200,
        easing: 'easeOutElastic(1, .8)'
    });
}

// Update ticket selection visual state
function updateTicketSelection() {
    document.querySelectorAll('.ticket-option').forEach(option => {
        const ticketType = option.dataset.ticketType;
        if (ticketQuantities[ticketType] > 0) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}

// Update order summary
function updateOrderSummary() {
    const orderItems = document.getElementById('orderItems');
    const subtotalElement = document.getElementById('subtotal');
    const serviceFeeElement = document.getElementById('serviceFee');
    const totalElement = document.getElementById('totalPrice');
    
    let subtotal = 0;
    let hasItems = false;
    let itemsHTML = '';
    
    // Calculate subtotal and build items list
    Object.keys(ticketQuantities).forEach(ticketType => {
        const quantity = ticketQuantities[ticketType];
        if (quantity > 0) {
            hasItems = true;
            const price = ticketPrices[ticketType];
            const itemTotal = quantity * price;
            subtotal += itemTotal;
            
            const ticketName = ticketType.charAt(0).toUpperCase() + ticketType.slice(1).replace('-', ' ');
            itemsHTML += `
                <div class="flex justify-between items-center">
                    <span class="text-white font-montserrat text-sm">${ticketName} × ${quantity}</span>
                    <span class="text-white font-montserrat text-sm">€${itemTotal}</span>
                </div>
            `;
        }
    });
    
    if (!hasItems) {
        orderItems.innerHTML = '<div class="text-warm-gray font-montserrat text-sm text-center py-4">Select tickets to see summary</div>';
        subtotalElement.textContent = '€0';
        serviceFeeElement.textContent = '€0';
        totalElement.textContent = '€0';
    } else {
        orderItems.innerHTML = itemsHTML;
        
        const serviceFee = Math.round(subtotal * 0.05); // 5% service fee
        const total = subtotal + serviceFee;
        
        subtotalElement.textContent = `€${subtotal}`;
        serviceFeeElement.textContent = `€${serviceFee}`;
        totalElement.textContent = `€${total}`;
        
        // Animate price change
        anime({
            targets: [subtotalElement, serviceFeeElement, totalElement],
            scale: [1.1, 1],
            duration: 300,
            easing: 'easeOutElastic(1, .8)'
        });
    }
}

// Initialize payment method selection
function initializePaymentMethods() {
    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
        radio.addEventListener('change', function() {
            selectedPaymentMethod = this.value;
            updatePaymentMethodUI();
            validateForm();
        });
    });
    
    // Add click handlers to payment method containers
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', function() {
            const paymentType = this.dataset.payment;
            document.querySelector(`input[value="${paymentType}"]`).checked = true;
            selectedPaymentMethod = paymentType;
            updatePaymentMethodUI();
            validateForm();
        });
    });
}

// Update payment method UI
function updatePaymentMethodUI() {
    // Update selected state
    document.querySelectorAll('.payment-method').forEach(method => {
        method.classList.remove('selected');
    });
    document.querySelector(`[data-payment="${selectedPaymentMethod}"]`).classList.add('selected');
    
    // Show/hide card details
    const cardDetails = document.getElementById('cardDetails');
    if (selectedPaymentMethod === 'card') {
        cardDetails.style.display = 'block';
        anime({
            targets: cardDetails,
            opacity: [0, 1],
            translateY: [-20, 0],
            duration: 400,
            easing: 'easeOutExpo'
        });
    } else {
        anime({
            targets: cardDetails,
            opacity: [1, 0],
            translateY: [0, -20],
            duration: 300,
            easing: 'easeOutExpo',
            complete: () => {
                cardDetails.style.display = 'none';
            }
        });
    }
}

// Format card number input
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
}

// Format expiry date input
function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
}

// Initialize form validation
function initializeFormValidation() {
    const form = document.getElementById('checkoutForm');
    const inputs = form.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('input', validateForm);
        input.addEventListener('blur', validateField);
    });
    
    form.addEventListener('submit', handleFormSubmit);
}

// Validate individual field
function validateField(e) {
    const field = e.target;
    const fieldName = field.id;
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldName) {
        case 'fullName':
            if (!field.value.trim()) {
                errorMessage = 'Full name is required';
                isValid = false;
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!field.value.trim()) {
                errorMessage = 'Email is required';
                isValid = false;
            } else if (!emailRegex.test(field.value)) {
                errorMessage = 'Please enter a valid email address';
                isValid = false;
            }
            break;
            
        case 'cardNumber':
            if (selectedPaymentMethod === 'card') {
                const cardNumber = field.value.replace(/\s/g, '');
                if (!cardNumber) {
                    errorMessage = 'Card number is required';
                    isValid = false;
                } else if (cardNumber.length < 13 || cardNumber.length > 19) {
                    errorMessage = 'Please enter a valid card number';
                    isValid = false;
                }
            }
            break;
            
        case 'expiryDate':
            if (selectedPaymentMethod === 'card') {
                const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
                if (!field.value) {
                    errorMessage = 'Expiry date is required';
                    isValid = false;
                } else if (!expiryRegex.test(field.value)) {
                    errorMessage = 'Please enter a valid expiry date (MM/YY)';
                    isValid = false;
                }
            }
            break;
            
        case 'cvv':
            if (selectedPaymentMethod === 'card') {
                if (!field.value) {
                    errorMessage = 'CVV is required';
                    isValid = false;
                } else if (field.value.length < 3 || field.value.length > 4) {
                    errorMessage = 'Please enter a valid CVV';
                    isValid = false;
                }
            }
            break;
            
        case 'cardholderName':
            if (selectedPaymentMethod === 'card') {
                if (!field.value.trim()) {
                    errorMessage = 'Cardholder name is required';
                    isValid = false;
                }
            }
            break;
    }
    
    // Update field appearance and error message
    const errorElement = document.getElementById(fieldName + 'Error');
    if (errorElement) {
        if (isValid) {
            field.classList.remove('error');
            errorElement.classList.remove('show');
        } else {
            field.classList.add('error');
            errorElement.textContent = errorMessage;
            errorElement.classList.add('show');
        }
    }
    
    return isValid;
}

// Validate entire form
function validateForm() {
    const form = document.getElementById('checkoutForm');
    const buyNowBtn = document.getElementById('buyNowBtn');
    const termsCheckbox = document.getElementById('terms');
    
    // Check if any tickets are selected
    const hasTickets = Object.values(ticketQuantities).some(qty => qty > 0);
    
    // Validate required fields
    const requiredFields = ['fullName', 'email'];
    if (selectedPaymentMethod === 'card') {
        requiredFields.push('cardNumber', 'expiryDate', 'cvv', 'cardholderName');
    }
    
    let allFieldsValid = true;
    requiredFields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (!field.value.trim()) {
            allFieldsValid = false;
        }
    });
    
    // Check if terms are accepted
    const termsAccepted = termsCheckbox.checked;
    
    // Enable/disable buy button
    const canSubmit = hasTickets && allFieldsValid && termsAccepted;
    buyNowBtn.disabled = !canSubmit;
    
    if (canSubmit) {
        buyNowBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    } else {
        buyNowBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    let isFormValid = true;
    const fieldsToValidate = ['fullName', 'email'];
    if (selectedPaymentMethod === 'card') {
        fieldsToValidate.push('cardNumber', 'expiryDate', 'cvv', 'cardholderName');
    }
    
    fieldsToValidate.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        const fieldEvent = { target: field };
        if (!validateField(fieldEvent)) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        showNotification('Please correct the errors above', 'error');
        return;
    }
    
    // Process payment
    processPayment();
}

// Process payment
function processPayment() {
    const buyNowBtn = document.getElementById('buyNowBtn');
    const originalText = buyNowBtn.textContent;
    
    // Show loading state
    buyNowBtn.textContent = 'PROCESSING...';
    buyNowBtn.classList.add('loading');
    buyNowBtn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Generate confirmation number
        const confirmationNumber = Math.random().toString(36).substr(2, 8).toUpperCase();
        document.getElementById('confirmationNumber').textContent = confirmationNumber;
        
        // Show success modal
        showSuccessModal();
        
        // Reset button
        buyNowBtn.textContent = originalText;
        buyNowBtn.classList.remove('loading');
        buyNowBtn.disabled = false;
        
        // Animate success
        anime({
            targets: '#successModal .success-animation',
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 600,
            easing: 'easeOutElastic(1, .8)'
        });
        
    }, 2000);
}

// Show success modal
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Animate modal appearance
    anime({
        targets: modal,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
}

// Close success modal
function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    
    anime({
        targets: modal,
        opacity: [1, 0],
        duration: 300,
        easing: 'easeOutQuad',
        complete: () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = 'auto';
            
            // Redirect to home page after a moment
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }
    });
}

// Download tickets (mock functionality)
function downloadTickets() {
    showNotification('Tickets would be downloaded as PDF in a real implementation!', 'info');
    closeSuccessModal();
}

// Initialize animations
function initializeAnimations() {
    // Animate page elements on load
    anime({
        targets: '.ticket-option',
        translateY: [50, 0],
        opacity: [0, 1],
        easing: 'easeOutExpo',
        duration: 800,
        delay: anime.stagger(200)
    });
    
    anime({
        targets: '.sticky > div',
        translateX: [50, 0],
        opacity: [0, 1],
        easing: 'easeOutExpo',
        duration: 1000,
        delay: 400
    });
    
    // Animate temperature gauge
    anime({
        targets: '.temperature-gauge::after',
        scale: [1, 1.1, 1],
        opacity: [0.5, 0.8, 0.5],
        easing: 'easeInOutSine',
        duration: 1500,
        loop: true
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-6 z-50 px-6 py-4 rounded-lg font-montserrat font-bold text-white max-w-sm`;
    
    if (type === 'success') {
        notification.classList.add('bg-fire-orange');
    } else if (type === 'error') {
        notification.classList.add('bg-neon-red');
    } else {
        notification.classList.add('bg-warm-gray');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 400,
        easing: 'easeOutExpo'
    });
    
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 400,
            easing: 'easeOutExpo',
            complete: () => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }
        });
    }, 3000);
}

// Add hover effects for interactive elements
document.addEventListener('DOMContentLoaded', () => {
    // Ticket option hover effects
    document.querySelectorAll('.ticket-option').forEach(option => {
        option.addEventListener('mouseenter', () => {
            if (!option.classList.contains('selected')) {
                anime({
                    targets: option,
                    scale: 1.02,
                    duration: 200,
                    easing: 'easeOutQuad'
                });
            }
        });
        
        option.addEventListener('mouseleave', () => {
            if (!option.classList.contains('selected')) {
                anime({
                    targets: option,
                    scale: 1,
                    duration: 200,
                    easing: 'easeOutQuad'
                });
            }
        });
    });
    
    // Quantity button hover effects
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            anime({
                targets: btn,
                scale: 1.1,
                duration: 150,
                easing: 'easeOutQuad'
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            anime({
                targets: btn,
                scale: 1,
                duration: 150,
                easing: 'easeOutQuad'
            });
        });
    });
});

// Console easter egg
console.log('%c🔥 PARTY FEVER 38° - CHECKOUT 🔥', 'color: #FF6600; font-size: 20px; font-weight: bold;');
console.log('%cSecure ticket purchasing system', 'color: #FFFFFF; font-size: 14px;');
console.log('%cAll transactions are encrypted and secure', 'color: #FF3300; font-size: 12px;');