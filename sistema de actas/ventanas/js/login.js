// Función para hashear texto
async function hashText(text) {
    const enc = new TextEncoder();
    const buf = await crypto.subtle.digest('SHA-256', enc.encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const mensaje = document.getElementById('mensaje');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const usuario = document.getElementById('usuario').value.trim();
        const password = document.getElementById('password').value;

        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        const user = usuarios.find(u => (u.username || u.usuario) === usuario);

        if (!user) {
            mensaje.textContent = '⚠️ El usuario no está registrado.';
            return;
        }

        // si existe passwordHash comparar con hash; si existe solo password (plain) migrar a hash
        if (user.passwordHash) {
            const h = await hashText(password);
            if (h !== user.passwordHash) { mensaje.textContent = '❌ Contraseña incorrecta.'; return; }
        } else if (user.password) {
            if (user.password !== password) { mensaje.textContent = '❌ Contraseña incorrecta.'; return; }
            // migración a hash
            user.passwordHash = await hashText(password);
            delete user.password;
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
        }

        // sesión como objeto en sessionStorage
        sessionStorage.setItem('sesionActiva', JSON.stringify({ username: usuario, inicio: new Date().toISOString() }));
        location.href = 'menu.html';
    });
});