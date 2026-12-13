(function () {
    const form = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const usernameError = document.getElementById('username-error');
    const passwordError = document.getElementById('password-error');
    const formAlert = document.getElementById('form-alert');
    const loginBtn = document.getElementById('login-btn');
    const toggleBtn = document.getElementById('toggle-password');

    function setFieldError(input, errorEl, message) {
        errorEl.textContent = message;
        if (message) {
            input.setAttribute('aria-invalid', 'true');
            input.setAttribute('aria-describedby', errorEl.id);
        } else {
            input.removeAttribute('aria-invalid');
        }
    }

    function showFormAlert(type, message) {
        formAlert.className = 'form-alert ' + type + ' visible';
        formAlert.textContent = message;
    }

    function hideFormAlert() {
        formAlert.className = 'form-alert';
        formAlert.textContent = '';
    }

    toggleBtn.addEventListener('click', function () {
        const isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        toggleBtn.textContent = isHidden ? 'Hide' : 'Show';
        toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        hideFormAlert();

        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        let valid = true;

        if (!username) {
            setFieldError(usernameInput, usernameError, 'Email or username is required.');
            valid = false;
        } else if (usernameInput.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)) {
            setFieldError(usernameInput, usernameError, 'Enter a valid email address.');
            valid = false;
        } else {
            setFieldError(usernameInput, usernameError, '');
        }

        if (!password) {
            setFieldError(passwordInput, passwordError, 'Password is required.');
            valid = false;
        } else if (password.length < 6) {
            setFieldError(passwordInput, passwordError, 'Password must be at least 6 characters.');
            valid = false;
        } else {
            setFieldError(passwordInput, passwordError, '');
        }

        if (!valid) {
            const firstInvalid = form.querySelector('[aria-invalid="true"]');
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        loginBtn.disabled = true;
        loginBtn.textContent = 'Signing in…';

        // Placeholder: replace with a real POST to your login endpoint, e.g.
        // fetch('/login', { method: 'POST', credentials: 'same-origin', ... }).
        setTimeout(function () {
            loginBtn.disabled = false;
            loginBtn.textContent = 'Sign in';
            // Demo: simulate a failed login. On a real backend, handle the
            // JSON response here — success → redirect; failure → show alert.
            showFormAlert('error', 'Invalid email or password.');
            formAlert.focus && formAlert.focus();
            passwordInput.value = '';
            passwordInput.focus();
        }, 800);
    });
})();