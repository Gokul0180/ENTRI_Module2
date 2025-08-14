document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.needs-validation');
    form.addEventListener('submit', function (event) {
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');

        if (password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity('Passwords do not match');
        } else {
            confirmPassword.setCustomValidity('');
        }

        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }

        form.classList.add('was-validated');
    }, false);

    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', function () {
            const targetId = this.getAttribute('data-target');
            const input = document.getElementById(targetId);
            const img = this.querySelector('img');

            if (input.type === 'password') {
                input.type = 'text';
                img.src = 'hide.png';
                img.alt = 'Hide password';
            } else {
                input.type = 'password';
                img.src = 'view.png';
                img.alt = 'Show password';
            }
        });
    });
});
