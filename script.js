// Eco Wellness Login Form
class EcoWellnessLoginForm extends FormUtils.LoginFormBase {
    constructor() {
        super({
            submitButtonSelector: '.harmony-button',
            formGroupSelector: '.organic-field',
            hideOnSuccess: ['.natural-social', '.nurture-signup', '.balance-divider'],
            validators: {
                email: (v) => {
                    if (!v) return { isValid: false, message: '😱 Your email helps us connect with you mindfully' };
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return { isValid: false, message: '👻 Please share a valid email address' };
                    return { isValid: true };
                },
                password: (v) => {
                    if (!v) return { isValid: false, message: '😱 Your sanctuary needs a protective key' };
                    if (v.length < 6) return { isValid: false, message: '👻 Please choose a stronger protection (6+ characters)' };
                    return { isValid: true };
                },
            },
        });
    }

    decorate() {
        if (!document.getElementById('wellness-keyframes')) {
            const style = document.createElement('style');
            style.id = 'wellness-keyframes';
            style.textContent = `
                @keyframes gentleBreath { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.01); } }
            `;
            document.head.appendChild(style);
        }

        // Mindful breathing animation on focus
        [this.form.querySelector('#email'), this.form.querySelector('#password')].forEach(input => {
            if (!input) return;
            input.setAttribute('placeholder', ' ');
            input.addEventListener('focus', () => {
                const nature = input.closest('.organic-field')?.querySelector('.field-nature');
                if (nature) nature.style.animation = 'gentleBreath 3s ease-in-out infinite';
            });
            input.addEventListener('blur', () => {
                const nature = input.closest('.organic-field')?.querySelector('.field-nature');
                if (nature) nature.style.animation = '';
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new EcoWellnessLoginForm();
    
    // Nature Toggle Animation
    const toggleBtn = document.querySelector('.nature-toggle');
    let isToggled = false;
    
    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove previous animation classes
            toggleBtn.classList.remove('toggle-active', 'toggle-reset');
            
            // Force reflow to restart animation
            void toggleBtn.offsetWidth;
            
            if (isToggled) {
                // Animate back to top: 25%
                toggleBtn.classList.add('toggle-reset');
                isToggled = false;
            } else {
                // Animate to top: 50%
                toggleBtn.classList.add('toggle-active');
                isToggled = true;
            }
        });
    }
});