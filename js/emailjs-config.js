/**
 * EmailJS Configuration for SendMe Technologies
 * This file contains reusable EmailJS functionality for all contact forms
 */

// EmailJS Configuration
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'A4Oao-xWolYhPQLCL',
    SERVICE_ID: 'service_pkaun4n',
    CONTACT_TEMPLATE_ID: 'template_dksvve5',
    DEMO_TEMPLATE_ID: 'template_mvu42p7'
};

// Initialize EmailJS when the script loads
(function () {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        console.log('EmailJS initialized successfully');
    } else {
        console.log('EmailJS library not loaded');
    }
})();

/**
 * Send email using EmailJS
 * @param {Object} templateParams - Parameters to send to the email template
 * @param {string} templateType - 'contact' or 'demo'
 * @param {Function} onSuccess - Success callback
 * @param {Function} onError - Error callback
 */
function sendEmail(templateParams, templateType = 'contact', onSuccess, onError) {
    if (typeof emailjs === 'undefined') {
        console.error('EmailJS is not loaded');
        if (onError) onError(new Error('EmailJS is not loaded'));
        return;
    }

    const templateId = templateType === 'demo' ? EMAILJS_CONFIG.DEMO_TEMPLATE_ID : EMAILJS_CONFIG.CONTACT_TEMPLATE_ID;

    emailjs.send(EMAILJS_CONFIG.SERVICE_ID, templateId, templateParams)
        .then(function (response) {
            console.log('Email sent successfully!', response.status, response.text);
            if (onSuccess) onSuccess(response);
        })
        .catch(function (error) {
            console.error('Failed to send email:', error);
            if (onError) onError(error);
        });
}

/**
 * Handle contact form submission
 * @param {HTMLFormElement} form - The form element
 * @param {Object} options - Configuration options
 */
function handleContactForm(form, options = {}) {
    const defaultOptions = {
        showLoading: true,
        resetOnSuccess: true,
        successMessage: 'Thank you! Your message has been sent successfully. We will get back to you soon.',
        errorMessage: 'Sorry, there was an error sending your message. Please try again or contact us directly.',
        statusElementId: 'form-status',
        submitButtonId: 'submit-btn',
        submitTextId: 'submit-text',
        loadingTextId: 'loading-text',
        templateType: 'contact'
    };

    const config = { ...defaultOptions, ...options };

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const submitBtn = document.getElementById(config.submitButtonId);
        const submitText = document.getElementById(config.submitTextId);
        const loadingText = document.getElementById(config.loadingTextId);
        const formStatus = document.getElementById(config.statusElementId);

        // Show loading state
        if (config.showLoading && submitBtn && submitText && loadingText) {
            submitBtn.disabled = true;
            submitText.classList.add('hidden');
            loadingText.classList.remove('hidden');
        }

        if (formStatus) {
            formStatus.classList.add('hidden');
        }

        // Prepare template parameters
        const formData = new FormData(form);
        const templateParams = prepareTemplateParams(formData, config.templateType);

        // Send email
        if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.PUBLIC_KEY) {
            sendEmail(
                templateParams,
                config.templateType,
                function (response) {
                    // Success
                    showFormStatus('success', config.successMessage, formStatus);
                    if (config.resetOnSuccess) {
                        form.reset();
                    }
                },
                function (error) {
                    // Error
                    showFormStatus('error', config.errorMessage, formStatus);
                }
            );
        } else {
            // Fallback for testing
            setTimeout(() => {
                showFormStatus('success', config.successMessage, formStatus);
                if (config.resetOnSuccess) {
                    form.reset();
                }
            }, 2000);
        }

        // Reset button state
        if (config.showLoading && submitBtn && submitText && loadingText) {
            setTimeout(() => {
                submitBtn.disabled = false;
                submitText.classList.remove('hidden');
                loadingText.classList.add('hidden');
            }, 1000);
        }
    });
}

/**
 * Prepare template parameters from form data
 * @param {FormData} formData - Form data
 * @param {string} templateType - 'contact' or 'demo'
 * @returns {Object} Template parameters
 */
function prepareTemplateParams(formData, templateType = 'contact') {
    const params = {
        to_name: 'SendMe Technologies Team',
        form_type: templateType === 'demo' ? 'Demo Request' : 'Contact Form'
    };

    // Handle different form field combinations
    if (formData.get('from_name')) {
        params.from_name = formData.get('from_name');
    } else if (formData.get('first_name') && formData.get('last_name')) {
        params.from_name = `${formData.get('first_name')} ${formData.get('last_name')}`;
        params.first_name = formData.get('first_name');
        params.last_name = formData.get('last_name');
    } else if (formData.get('name')) {
        params.from_name = formData.get('name');
    }

    // Standard fields
    params.from_email = formData.get('from_email') || formData.get('email');
    params.phone = formData.get('phone') || 'Not provided';
    params.company = formData.get('company') || 'Not provided';
    params.service = formData.get('service') || 'Not specified';
    params.budget = formData.get('budget') || 'Not specified';
    params.timeline = formData.get('timeline') || 'Not specified';
    params.message = formData.get('message') || 'No message provided';

    // Demo specific fields
    if (templateType === 'demo') {
        params.preferred_time = formData.get('preferred-time') || formData.get('preferred_time') || 'Not specified';
        params.business_type = formData.get('business-type') || formData.get('business_type') || 'Not specified';
    }

    return params;
}

/**
 * Show form status message
 * @param {string} type - 'success' or 'error'
 * @param {string} message - Message to display
 * @param {HTMLElement} statusElement - Status element
 */
function showFormStatus(type, message, statusElement) {
    if (!statusElement) return;

    statusElement.classList.remove('hidden', 'bg-green-100', 'text-green-700', 'bg-red-100', 'text-red-700');

    if (type === 'success') {
        statusElement.classList.add('bg-green-100', 'text-green-700');
        statusElement.innerHTML = '<i class="fas fa-check-circle mr-2"></i>' + message;
    } else {
        statusElement.classList.add('bg-red-100', 'text-red-700');
        statusElement.innerHTML = '<i class="fas fa-exclamation-circle mr-2"></i>' + message;
    }

    // Auto-hide after 8 seconds
    setTimeout(() => {
        statusElement.classList.add('hidden');
    }, 8000);
}

/**
 * Add form validation
 * @param {HTMLFormElement} form - The form element
 */
function addFormValidation(form) {
    const inputs = form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
        // Real-time validation
        input.addEventListener('input', function () {
            validateField(this);
        });

        input.addEventListener('blur', function () {
            validateField(this);
        });
    });

    // Email specific validation
    const emailInput = form.querySelector('input[type="email"]');
    if (emailInput) {
        emailInput.addEventListener('input', function () {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (this.value && !emailRegex.test(this.value)) {
                this.classList.add('border-red-300');
                this.classList.remove('border-gray-300');
            } else {
                this.classList.remove('border-red-300');
                this.classList.add('border-gray-300');
            }
        });
    }

    // Phone number formatting
    const phoneInput = form.querySelector('input[type="tel"]');
    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            this.value = value;
        });
    }
}

/**
 * Validate individual form field
 * @param {HTMLElement} field - Form field to validate
 */
function validateField(field) {
    if (field.hasAttribute('required') && field.value.trim() === '') {
        field.classList.add('border-red-300');
        field.classList.remove('border-gray-300');
    } else {
        field.classList.remove('border-red-300');
        field.classList.add('border-gray-300');
    }
}

/**
 * Initialize contact forms on page load
 */
document.addEventListener('DOMContentLoaded', function () {
    const contactForms = document.querySelectorAll('#contact-form');
    const demoForms = document.querySelectorAll('#demo-form');

    contactForms.forEach(form => {
        handleContactForm(form, { templateType: 'contact' });
        addFormValidation(form);
    });

    demoForms.forEach(form => {
        handleContactForm(form, { templateType: 'demo' });
        addFormValidation(form);
    });
});
