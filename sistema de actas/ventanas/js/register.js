async function hashText(text) {
    const enc = new TextEncoder();
    const buf = await crypto.subtle.digest('SHA-256', enc.encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registroForm');
    const mensaje = document.getElementById('mensaje');
    if (!form) return;

    // Validaciones de entrada
    form.nombre.addEventListener('input', function () {
        this.value = this.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ]/g, '');
    });

    form.apellido.addEventListener('input', function () {
        this.value = this.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ]/g, '');
    });

    form.dni.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9]/g, '');
        if (this.value.length > 8) this.value = this.value.slice(0, 8);
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        mensaje.textContent = '';

        const usuario = form.usuario.value.trim();
        const password = form.password.value;
        const confirmar = form.confirmar.value;
        const nombre = form.nombre.value.trim();
        const apellido = form.apellido.value.trim();
        const dni = form.dni.value.trim();
        const claveRol = form.claveRol.value.trim();

        if (password !== confirmar) {
            mensaje.textContent = '❌ Las contraseñas no coinciden.';
            return;
        }

        if (password.length < 6) {
            mensaje.textContent = '❌ La contraseña debe tener al menos 6 caracteres.';
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        if (usuarios.some(u => u.username === usuario)) {
            mensaje.textContent = '⚠️ El usuario ya existe.';
            return;
        }

        // Validar rol
        let rol = null;
        if (claveRol === 'prof123') rol = 'Docente';
        else if (claveRol === 'dir123') rol = 'Directivo';
        else {
            mensaje.textContent = '❌ Clave incorrecta. Solo docentes y directivos pueden registrarse.';
            return;
        }

        // Hash de contraseña y guardado
        const passwordHash = await hashText(password);
        const nuevoUsuario = {
            username: usuario,
            nombre,
            apellido,
            dni,
            passwordHash,
            role: rol,
            createdAt: new Date().toISOString()
        };

        usuarios.push(nuevoUsuario);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        mensaje.textContent = `✅ Usuario registrado con éxito como ${rol}`;
        mensaje.style.color = 'green';

        // Redireccionar después de 1 segundo
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    });
});