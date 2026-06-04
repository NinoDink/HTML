const senhaInput = document.getElementById('senhaInput');
const senhaError = document.getElementById('senhaError');
const senhaMostrar = document.getElementById('senhaMostrar');
const estudanteCheckbox = document.getElementById('estudante');
const estudanteFieldset = document.getElementById('estudanteFieldset');

function validatePassword() {
    const value = senhaInput.value.trim();
    const minLength = 8;

    if (value.length >= minLength) {
        senhaError.textContent = '';
        senhaInput.classList.remove('invalid');
        return true;
    }

    senhaError.textContent = 'Senha deve ter pelo menos 8 caracteres';
    senhaInput.classList.add('invalid');
    return false;
}

function togglePasswordVisibility() {
    const type = senhaInput.type === 'password' ? 'text' : 'password';
    senhaInput.type = type;
    senhaMostrar.textContent = type === 'password' ? 'Mostrar/Ocultar' : 'Mostrar/Ocultar';
}

function updateStudentFieldset() {
    const isStudent = estudanteCheckbox.checked;
    estudanteFieldset.hidden = !isStudent;
    estudanteFieldset.disabled = !isStudent;
}

senhaInput.addEventListener('input', validatePassword);
senhaMostrar.addEventListener('click', togglePasswordVisibility);
estudanteCheckbox.addEventListener('change', updateStudentFieldset);

window.addEventListener('load', () => {
    validatePassword();
    updateStudentFieldset();

    setInterval(() => {
        validatePassword();
    }, 60 * 60 * 1000);
});
