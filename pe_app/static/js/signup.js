// Signup Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signupForm');
    const signupButton = document.getElementById('signupButton');
    
    // User type selection functionality
    const userTypeCards = document.querySelectorAll('.user-type-card');
    const studentType = document.getElementById('studentType');
    const shopkeeperType = document.getElementById('shopkeeperType');
    
    userTypeCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove active state from all cards
            userTypeCards.forEach(c => {
                c.classList.remove('border-blue-500', 'border-green-500', 'bg-blue-50', 'bg-green-50');
                c.classList.add('border-gray-200');
            });
            
            // Add active state to clicked card and show appropriate fields
            if (this.closest('label').getAttribute('for') === 'studentType') {
                this.classList.remove('border-gray-200');
                this.classList.add('border-blue-500', 'bg-blue-50');
                studentType.checked = true;
                
                // Show student fields, hide shopkeeper fields
                document.getElementById('studentFields').classList.remove('hidden');
                document.getElementById('shopkeeperFields').classList.add('hidden');
                
                // Update required attributes for student fields
                updateRequiredFields('student');
            } else {
                this.classList.remove('border-gray-200');
                this.classList.add('border-green-500', 'bg-green-50');
                shopkeeperType.checked = true;
                
                // Show shopkeeper fields, hide student fields
                document.getElementById('shopkeeperFields').classList.remove('hidden');
                document.getElementById('studentFields').classList.add('hidden');
                
                // Update required attributes for shopkeeper fields
                updateRequiredFields('shopkeeper');
            }
        });
    });
    
    // Function to update required attributes based on user type
    function updateRequiredFields(userType) {
        const studentFields = ['firstName', 'lastName', 'email', 'phone', 'collegeName'];
        const shopkeeperFields = ['ownerName', 'shopName', 'shopEmail', 'shopPhone', 'shopLocation', 'shopAddress', 'legalDocumentFile'];
        
        if (userType === 'student') {
            // Make student fields required
            studentFields.forEach(field => {
                const element = document.getElementById(field);
                if (element) element.setAttribute('required', 'required');
            });
            
            // Remove required from shopkeeper fields
            shopkeeperFields.forEach(field => {
                const element = document.getElementById(field);
                if (element) element.removeAttribute('required');
            });
        } else {
            // Make shopkeeper fields required
            shopkeeperFields.forEach(field => {
                const element = document.getElementById(field);
                if (element) element.setAttribute('required', 'required');
            });
            
            // Remove required from student fields
            studentFields.forEach(field => {
                const element = document.getElementById(field);
                if (element) element.removeAttribute('required');
            });
        }
    }
    
    // Password toggle functionality
    const togglePassword = document.getElementById('togglePassword');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const eyeIcon = document.getElementById('eyeIcon');
    const eyeIcon2 = document.getElementById('eyeIcon2');

    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        eyeIcon.classList.toggle('fa-eye');
        eyeIcon.classList.toggle('fa-eye-slash');
    });

    toggleConfirmPassword.addEventListener('click', function() {
        const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPasswordInput.setAttribute('type', type);
        eyeIcon2.classList.toggle('fa-eye');
        eyeIcon2.classList.toggle('fa-eye-slash');
    });

    // Validation functions
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function validatePassword(password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    }

    function validatePhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }

    function validateName(name) {
        return name.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(name);
    }

    // Show error message
    function showError(inputId, message) {
        const errorElement = document.getElementById(inputId + 'Error');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.remove('hidden');
            document.getElementById(inputId).classList.add('border-red-500');
        }
    }

    // Hide error message
    function hideError(inputId) {
        const errorElement = document.getElementById(inputId + 'Error');
        if (errorElement) {
            errorElement.classList.add('hidden');
            document.getElementById(inputId).classList.remove('border-red-500');
        }
    }

    // Real-time validation
    const inputs = {
        // Student fields
        firstName: { validate: validateName, message: 'First name must be at least 2 characters and contain only letters' },
        lastName: { validate: validateName, message: 'Last name must be at least 2 characters and contain only letters' },
        email: { validate: validateEmail, message: 'Please enter a valid email address' },
        phone: { validate: validatePhone, message: 'Please enter a valid phone number' },
        collegeName: { validate: (value) => value.trim().length >= 3, message: 'College name must be at least 3 characters' },
        
        // Shopkeeper fields
        ownerName: { validate: validateName, message: 'Owner name must be at least 2 characters and contain only letters' },
        shopName: { validate: (value) => value.trim().length >= 2, message: 'Shop name must be at least 2 characters' },
        shopEmail: { validate: validateEmail, message: 'Please enter a valid email address' },
        shopPhone: { validate: validatePhone, message: 'Please enter a valid phone number' },
        shopLocation: { validate: (value) => value !== '', message: 'Please select shop location' },
        shopAddress: { validate: (value) => value.trim().length >= 10, message: 'Address must be at least 10 characters' },
        legalDocumentFile: { validate: (value) => value && value.files.length > 0, message: 'Please upload a legal document' },
        
        // Common fields
        password: { validate: validatePassword, message: 'Password must be at least 8 characters with uppercase, lowercase, number, and special character' },
        confirmPassword: { validate: (value) => value === passwordInput.value, message: 'Passwords do not match' }
    };

    // Add blur event listeners for real-time validation
    Object.keys(inputs).forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('blur', function() {
                const value = this.value.trim();
                if (!value) {
                    showError(inputId, `${inputId.charAt(0).toUpperCase() + inputId.slice(1)} is required`);
                } else if (!inputs[inputId].validate(value)) {
                    showError(inputId, inputs[inputId].message);
                } else {
                    hideError(inputId);
                }
            });

            // Clear error on input
            input.addEventListener('input', function() {
                hideError(inputId);
            });
        }
    });

    // Special handling for confirm password
    confirmPasswordInput.addEventListener('blur', function() {
        const value = this.value;
        if (!value) {
            showError('confirmPassword', 'Please confirm your password');
        } else if (value !== passwordInput.value) {
            showError('confirmPassword', 'Passwords do not match');
        } else {
            hideError('confirmPassword');
        }
    });

    // Update confirm password validation when password changes
    passwordInput.addEventListener('input', function() {
        if (confirmPasswordInput.value) {
            if (confirmPasswordInput.value !== this.value) {
                showError('confirmPassword', 'Passwords do not match');
            } else {
                hideError('confirmPassword');
            }
        }
    });

    // Form submission
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset all errors
        Object.keys(inputs).forEach(inputId => {
            hideError(inputId);
        });
        
        let isValid = true;
        const formData = {};

        // Validate all required fields
        Object.keys(inputs).forEach(inputId => {
            const input = document.getElementById(inputId);
            const value = input.value.trim();
            formData[inputId] = value;

            if (!value) {
                showError(inputId, `${inputId.charAt(0).toUpperCase() + inputId.slice(1)} is required`);
                isValid = false;
            } else if (!inputs[inputId].validate(value)) {
                showError(inputId, inputs[inputId].message);
                isValid = false;
            }
        });

        // Validate user type selection
        const selectedUserType = document.querySelector('input[name="userType"]:checked');
        if (!selectedUserType) {
            showSuccessMessage('Please select your account type (Student or Shopkeeper)', 'error');
            isValid = false;
        }

        // Validate terms checkbox
        const termsCheckbox = document.getElementById('terms');
        if (!termsCheckbox.checked) {
            showSuccessMessage('Please accept the Terms of Service and Privacy Policy', 'error');
            isValid = false;
        }

        if (isValid) {
            // Show loading state
            signupButton.disabled = true;
            signupButton.innerHTML = `
                <span class="absolute left-0 inset-y-0 flex items-center pl-3">
                    <i class="fas fa-spinner fa-spin text-blue-500 group-hover:text-blue-400"></i>
                </span>
                Creating Account...
            `;

            // Collect all form data
            const allFormData = new FormData(signupForm);
            const userType = allFormData.get('userType');
            
            const userData = {
                userType: userType,
                password: allFormData.get('password'),
                newsletter: allFormData.get('newsletter') === 'on'
            };
            
            // Add user type specific data
            if (userType === 'student') {
                Object.assign(userData, {
                    firstName: allFormData.get('firstName'),
                    lastName: allFormData.get('lastName'),
                    email: allFormData.get('email'),
                    phone: allFormData.get('phone'),
                    dateOfBirth: allFormData.get('dateOfBirth'),
                    collegeName: allFormData.get('collegeName'),
                    studentId: allFormData.get('studentId'),
                    course: allFormData.get('course'),
                    yearOfStudy: allFormData.get('yearOfStudy')
                });
            } else if (userType === 'shopkeeper') {
                Object.assign(userData, {
                    ownerName: allFormData.get('ownerName'),
                    shopName: allFormData.get('shopName'),
                    shopEmail: allFormData.get('shopEmail'),
                    shopPhone: allFormData.get('shopPhone'),
                    shopLocation: allFormData.get('shopLocation'),
                    shopAddress: allFormData.get('shopAddress'),
                    legalDocument: allFormData.get('legalDocumentFile')
                });
            }

            // Frontend-only: simulate success and redirect to dashboard based on type
            setTimeout(() => {
                console.log('User registration data:', userData);
                showSuccessMessage('Account created successfully! Redirecting to your dashboard...');
                const dest = userType === 'shopkeeper' ? '/dashboard/shopkeeper/' : '/dashboard/user/';
                setTimeout(() => { window.location.href = dest; }, 1200);
            }, 1200);
        }
    });

    // Success/Error message function
    function showSuccessMessage(message, type = 'success') {
        const bgColor = type === 'error' ? 'bg-red-500' : 'bg-green-500';
        const icon = type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle';
        
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas ${icon} mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }

    // Add input focus effects
    const allInputs = document.querySelectorAll('input, select');
    allInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.classList.add('ring-2', 'ring-blue-500');
        });
        
        input.addEventListener('blur', function() {
            this.classList.remove('ring-2', 'ring-blue-500');
        });
    });

    // Password strength indicator
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strengthIndicator = document.createElement('div');
        strengthIndicator.id = 'passwordStrength';
        
        let strength = 0;
        let message = '';
        let color = 'text-red-500';
        
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[@$!%*?&]/.test(password)) strength++;
        
        switch(strength) {
            case 0:
            case 1:
                message = 'Very Weak';
                color = 'text-red-500';
                break;
            case 2:
                message = 'Weak';
                color = 'text-orange-500';
                break;
            case 3:
                message = 'Fair';
                color = 'text-yellow-500';
                break;
            case 4:
                message = 'Good';
                color = 'text-blue-500';
                break;
            case 5:
                message = 'Strong';
                color = 'text-green-500';
                break;
        }
        
        // Remove existing indicator
        const existingIndicator = document.getElementById('passwordStrength');
        if (existingIndicator) {
            existingIndicator.remove();
        }
        
        // Add new indicator
        if (password.length > 0) {
            strengthIndicator.className = `text-xs mt-1 ${color}`;
            strengthIndicator.innerHTML = `Password strength: ${message}`;
            passwordInput.parentElement.appendChild(strengthIndicator);
        }
    });

    // Auto-format phone numbers
    const phoneInput = document.getElementById('phone');
    const shopPhoneInput = document.getElementById('shopPhone');
    
    [phoneInput, shopPhoneInput].forEach(input => {
        if (input) {
            input.addEventListener('input', function() {
                let value = this.value.replace(/\D/g, '');
                if (value.length > 0) {
                    if (value.length <= 3) {
                        value = `(${value}`;
                    } else if (value.length <= 6) {
                        value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
                    } else {
                        value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
                    }
                }
                this.value = value;
            });
        }
    });
    
    // File upload functionality
    const legalDocumentFile = document.getElementById('legalDocumentFile');
    if (legalDocumentFile) {
        legalDocumentFile.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                // Check file size (10MB limit)
                if (file.size > 10 * 1024 * 1024) {
                    showSuccessMessage('File size must be less than 10MB', 'error');
                    this.value = '';
                    return;
                }
                
                // Check file type
                const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
                if (!allowedTypes.includes(file.type)) {
                    showSuccessMessage('Please upload a valid file type (PDF, JPG, PNG, DOC, DOCX)', 'error');
                    this.value = '';
                    return;
                }
                
                // Show success message
                showSuccessMessage(`File "${file.name}" uploaded successfully!`);
            }
        });
    }

    // Terms and Privacy links
    const termsLinks = document.querySelectorAll('a[href="#"]');
    termsLinks.forEach(link => {
        if (link.textContent.includes('Terms of Service') || link.textContent.includes('Privacy Policy')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                showSuccessMessage('Terms and Privacy pages coming soon!');
            });
        }
    });
}); 