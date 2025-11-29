// Login Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');
    const loginButton = document.getElementById('loginButton');

    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        eyeIcon.classList.toggle('fa-eye');
        eyeIcon.classList.toggle('fa-eye-slash');
    });

    // Email validation
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Show error message
    function showError(inputId, message) {
        const errorElement = document.getElementById(inputId + 'Error');
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
        document.getElementById(inputId).classList.add('border-red-500');
    }

    // Hide error message
    function hideError(inputId) {
        const errorElement = document.getElementById(inputId + 'Error');
        errorElement.classList.add('hidden');
        document.getElementById(inputId).classList.remove('border-red-500');
    }

    // Real-time validation
    emailInput.addEventListener('blur', function() {
        const email = this.value.trim();
        if (!email) {
            showError('email', 'Email is required');
        } else if (!validateEmail(email)) {
            showError('email', 'Please enter a valid email address');
        } else {
            hideError('email');
        }
    });

    passwordInput.addEventListener('blur', function() {
        const password = this.value;
        if (!password) {
            showError('password', 'Password is required');
        } else if (password.length < 6) {
            showError('password', 'Password must be at least 6 characters long');
        } else {
            hideError('password');
        }
    });

    // User type selection handling
    const userTypeOptions = document.querySelectorAll('input[name="user_type"]');
    userTypeOptions.forEach(option => {
        option.addEventListener('change', function() {
            // Update visual selection
            document.querySelectorAll('.user-type-option').forEach(div => {
                div.classList.remove('border-blue-500', 'bg-blue-50');
                div.classList.add('border-gray-200');
            });
            
            if (this.checked) {
                const optionDiv = this.parentElement.querySelector('.user-type-option');
                optionDiv.classList.remove('border-gray-200');
                optionDiv.classList.add('border-blue-500', 'bg-blue-50');
            }
        });
    });

    // Initialize first option as selected
    const firstOption = document.querySelector('input[name="user_type"]:checked');
    if (firstOption) {
        const optionDiv = firstOption.parentElement.querySelector('.user-type-option');
        optionDiv.classList.add('border-blue-500', 'bg-blue-50');
    }

    // Form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset errors
        hideError('email');
        hideError('password');
        
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const userType = document.querySelector('input[name="user_type"]:checked').value;
        let isValid = true;

        // Validate email
        if (!email) {
            showError('email', 'Email is required');
            isValid = false;
        } else if (!validateEmail(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }

        // Validate password
        if (!password) {
            showError('password', 'Password is required');
            isValid = false;
        } else if (password.length < 6) {
            showError('password', 'Password must be at least 6 characters long');
            isValid = false;
        }

        if (isValid) {
            // Show loading state
            loginButton.disabled = true;
            loginButton.innerHTML = `
                <span class="absolute left-0 inset-y-0 flex items-center pl-3">
                    <i class="fas fa-spinner fa-spin text-blue-500 group-hover:text-blue-400"></i>
                </span>
                Signing In...
            `;

            // Frontend-only redirect to dashboards
            setTimeout(() => {
                showSuccessMessage('Login successful! Redirecting...');
                const dest = userType === 'shopkeeper' ? '/dashboard/shopkeeper/' : '/dashboard/user/';
                window.location.href = dest;
            }, 800);
        }
    });


    // Reset login button
    function resetLoginButton() {
        loginButton.disabled = false;
        loginButton.innerHTML = `
            <span class="absolute left-0 inset-y-0 flex items-center pl-3">
                <i class="fas fa-sign-in-alt text-blue-500 group-hover:text-blue-400"></i>
            </span>
            Sign In
        `;
    }

    // Show error message
    function showErrorMessage(message) {
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full';
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-exclamation-circle mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // Success message function
    function showSuccessMessage(message) {
        // Create success notification
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full';
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-check-circle mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Add input focus effects
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('ring-2', 'ring-blue-500');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('ring-2', 'ring-blue-500');
        });
    });

    // Remember me functionality
    const rememberMe = document.getElementById('remember-me');
    if (rememberMe) {
        // Check if there's a saved email
        const savedEmail = localStorage.getItem('rememberedEmail');
        if (savedEmail) {
            emailInput.value = savedEmail;
            rememberMe.checked = true;
        }

        // Save email when form is submitted
        loginForm.addEventListener('submit', function() {
            if (rememberMe.checked) {
                localStorage.setItem('rememberedEmail', emailInput.value);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
        });
    }

    // Social login buttons (placeholder functionality)
    const socialButtons = document.querySelectorAll('button[type="button"]');
    socialButtons.forEach(button => {
        if (button.textContent.includes('Google') || button.textContent.includes('Facebook')) {
            button.addEventListener('click', function() {
                showSuccessMessage('Social login coming soon!');
            });
        }
    });

    // Forgot password link
    const forgotPasswordLink = document.querySelector('a[href="#"]');
    if (forgotPasswordLink && forgotPasswordLink.textContent.includes('Forgot password')) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            showSuccessMessage('Password reset feature coming soon!');
        });
    }
}); 