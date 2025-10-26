document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if(loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            localStorage.setItem('user', JSON.stringify({email,password}));
            alert('Login Successful!');
            window.location.href = 'editor.html';
        });
    }

    const toggleBtn = document.getElementById('toggleTheme');
    if(toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            document.body.classList.toggle('black-mode');
        });
    }

    // Load saved document
    const frame = document.getElementById('editorFrame');
    if(frame && localStorage.getItem('docContent')) {
        frame.onload = function() {
            frame.contentDocument.body.innerHTML = localStorage.getItem('docContent');
        };
    }
});