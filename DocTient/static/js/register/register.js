(() => {
    const ROLE_CTA = {
        patient: 'Create patient account',
        doctor: 'Create physician account',
    };

    const form = document.getElementById('registerForm');
    const roleRadios = document.querySelectorAll('input[name="role"]');
    const specialtyGroup = document.getElementById('specialtyGroup');
    const submitBtn = document.getElementById('submitBtn');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');

    function syncRoleUI() {
        const checked = document.querySelector('input[name="role"]:checked');
        const role = checked ? checked.value : 'patient';

        if (specialtyGroup) {
            specialtyGroup.hidden = role !== 'doctor';
        }
        if (submitBtn && !submitBtn.disabled) {
            submitBtn.textContent = ROLE_CTA[role] || ROLE_CTA.patient;
        }
    }

    roleRadios.forEach((radio) => {
        radio.addEventListener('change', syncRoleUI);
    });

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const showing = passwordInput.type === 'text';
            passwordInput.type = showing ? 'password' : 'text';
            togglePassword.textContent = showing ? 'Show' : 'Hide';
            togglePassword.setAttribute('aria-pressed', String(!showing));
            togglePassword.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
        });
    }

    if (form && submitBtn) {
        form.addEventListener('submit', () => {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Creating account...';
        });
    }

    syncRoleUI();
})();
