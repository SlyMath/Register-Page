const form = document.getElementById('form');
const username_input = document.getElementById('username-input');
const email_input = document.getElementById('email-input');
const password_input = document.getElementById('password-input');
const repeat_password_input = document.getElementById('repeat-password-input');

// Configuration des règles de validation
const VALIDATION_RULES = {
    username: {
        minLength: 3,
        maxLength: 20,
        pattern: /^[a-zA-Z0-9_-]+$/,
        messages: {
            required: 'Le nom d\'utilisateur est requis',
            minLength: 'Le nom d\'utilisateur doit contenir au moins 3 caractères',
            maxLength: 'Le nom d\'utilisateur ne doit pas dépasser 20 caractères',
            pattern: 'Le nom d\'utilisateur ne peut contenir que des lettres, chiffres, tirets et underscores'
        }
    },
    password: {
        minLength: 8,
        pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
        messages: {
            required: 'Le mot de passe est requis',
            minLength: 'Le mot de passe doit contenir au moins 8 caractères',
            pattern: 'Le mot de passe doit contenir au moins: 1 majuscule, 1 minuscule, 1 chiffre et 1 caractère spécial'
        }
    }
};

// Fonction pour afficher un message avec animation
function showError(input, message, isWarning = false) {
    const formGroup = input.parentElement;
    formGroup.classList.add('incorrect');
    const errorDisplay = formGroup.querySelector('.error-message');
    if (errorDisplay) {
        errorDisplay.textContent = message;
        errorDisplay.style.display = 'block';
        errorDisplay.style.color = isWarning ? '#ff9900' : '#f06272';
        
        // Animation d'apparition
        errorDisplay.style.opacity = '0';
        errorDisplay.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            errorDisplay.style.transition = 'all 0.3s ease';
            errorDisplay.style.opacity = '1';
            errorDisplay.style.transform = 'translateY(0)';
        }, 10);
    }
}

// Fonction pour effacer un message d'erreur avec animation
function clearError(input) {
    const formGroup = input.parentElement;
    const errorDisplay = formGroup.querySelector('.error-message');
    if (errorDisplay) {
        errorDisplay.style.transition = 'all 0.3s ease';
        errorDisplay.style.opacity = '0';
        errorDisplay.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            formGroup.classList.remove('incorrect');
            errorDisplay.style.display = 'none';
            errorDisplay.textContent = '';
        }, 300);
    }
}

// Validation en temps réel avec debounce
[username_input, email_input, password_input, repeat_password_input].forEach(input => {
    let debounceTimer;
    
    input.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => validateField(input), 500);
    });
    
    input.addEventListener('blur', () => {
        clearTimeout(debounceTimer);
        validateField(input, true);
    });
});

function validateField(input, isSubmit = false) {
    const value = input.value.trim();
    
    // Si le champ est vide et ce n'est pas une soumission
    if (!isSubmit && value === '') {
        clearError(input);
        return true;
    }
    
    switch(input.id) {
        case 'username-input':
            if (value === '') {
                showError(input, VALIDATION_RULES.username.messages.required);
                return false;
            }
            if (!VALIDATION_RULES.username.pattern.test(value)) {
                showError(input, VALIDATION_RULES.username.messages.pattern);
                return false;
            }
            if (value.length < VALIDATION_RULES.username.minLength) {
                showError(input, VALIDATION_RULES.username.messages.minLength);
                return false;
            }
            if (value.length > VALIDATION_RULES.username.maxLength) {
                showError(input, VALIDATION_RULES.username.messages.maxLength);
                return false;
            }
            clearError(input);
            break;
            
        case 'email-input':
            if (value === '') {
                showError(input, 'L\'email est requis');
                return false;
            }
            if (!value.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) {
                showError(input, 'Veuillez entrer une adresse email valide');
                return false;
            }
            clearError(input);
            break;
            
        case 'password-input':
            if (value === '') {
                showError(input, VALIDATION_RULES.password.messages.required);
                return false;
            }
            
            if (value.length < VALIDATION_RULES.password.minLength) {
                showError(input, VALIDATION_RULES.password.messages.minLength);
                return false;
            }
            
            if (!VALIDATION_RULES.password.pattern.test(value)) {
                showError(input, VALIDATION_RULES.password.messages.pattern);
                return false;
            }
            
            clearError(input);
            return true;  
            
        case 'repeat-password-input':
            if (value === '') {
                showError(input, 'Veuillez confirmer votre mot de passe');
                return false;
            }
            if (value !== password_input.value) {
                showError(input, 'Les mots de passe ne correspondent pas');
                return false;
            }
            clearError(input);
            break;
    }
}

// Gestion de la soumission du formulaire
form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    
    // Valider tous les champs
    [username_input, email_input, password_input, repeat_password_input].forEach(input => {
        if (!validateField(input, true)) {
            isValid = false;
        }
    });
    
    if (isValid) {
        // Animation du bouton de soumission
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Inscription en cours...';
        
        // Simulation d'envoi (à remplacer par votre logique d'envoi réelle)
        setTimeout(() => {
            console.log('Formulaire envoyé avec succès !');
            
            // Animation de succès
            submitButton.style.backgroundColor = '#4CAF50';
            submitButton.textContent = 'Inscription réussie !';
            
            // Réinitialisation après 1.5 secondes
            setTimeout(() => {
                form.reset();
                submitButton.style.backgroundColor = '';
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                
                // Effacer tous les messages d'erreur
                [username_input, email_input, password_input, repeat_password_input].forEach(input => {
                    clearError(input);
                });
            }, 1500);
        }, 1500);
    }
});