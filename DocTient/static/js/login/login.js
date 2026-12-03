(() => {
    const form = document.querySelector('.login-auth-form');
    if (!form) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn ? submitBtn.innerHTML : '';

    form.addEventListener('submit', (e) => {
        if (form.dataset.submitting === 'true') {
            e.preventDefault();
            return;
        }
        form.dataset.submitting = 'true';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Signing in...';
        }
    });

    window.addEventListener('pageshow', (e) => {
        if (e.persisted) {
            delete form.dataset.submitting;
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHTML;
            }
        }
    });
})();
