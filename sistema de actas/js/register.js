<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="ícono.ico" type="image/x-icon">
  <title>Registro - Sistema de Actas</title>
  <link rel="stylesheet" href="styles.css">
</head>

<body>
  <div class="card">
    <h2>Registro de Usuario</h2>
    <form id="registroForm" autocomplete="off">

      <!-- Nombre: solo letras -->
      <input type="text" name="nombre" placeholder="Nombre" required maxlength="15" pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ]{1,15}"
        title="Solo se permiten letras (máximo 15 caracteres)">

      <!-- Apellido: solo letras -->
      <input type="text" name="apellido" placeholder="Apellido" required maxlength="15"
        pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ]{1,15}" title="Solo se permiten letras (máximo 15 caracteres)">

      <!-- DNI: exactamente 8 números -->
      <input type="text" name="dni" placeholder="DNI (8 dígitos)" required maxlength="8" pattern="[0-9]{8}"
        title="Debe contener exactamente 8 números">

      <!-- Usuario -->
      <input type="text" name="usuario" placeholder="Usuario" required minlength="4" maxlength="15">

      <!-- Contraseña -->
      <input type="password" name="password" placeholder="Contraseña" required minlength="6" maxlength="15">

      <!-- Confirmar contraseña -->
      <input type="password" name="confirmar" placeholder="Confirmar Contraseña" required minlength="6" maxlength="15">

      <!-- Clave especial para roles -->
      <input type="text" name="claveRol" placeholder="Clave especial" title="clave especial de rol">

      <button type="submit">Registrar</button>
    </form>
    <a href="index.html" class="link">Volver al Login</a>
  </div>

  <script>
    const form = document.getElementById("registroForm");

    // 🔹 Validaciones de entrada
    form.nombre.addEventListener("input", function () {
      this.value = this.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ]/g, "");
    });
    form.apellido.addEventListener("input", function () {
      this.value = this.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ]/g, "");
    });
    form.dni.addEventListener("input", function () {
      this.value = this.value.replace(/[^0-9]/g, "");
      if (this.value.length > 8) this.value = this.value.slice(0, 8);
    });

    // 🔹 Manejo del formulario
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const usuario = form.usuario.value.trim();
      const password = form.password.value.trim();
      const confirmar = form.confirmar.value.trim();
      const claveRol = form.claveRol.value.trim();

      if (password !== confirmar) {
        alert("❌ Las contraseñas no coinciden.");
        return;
      }

      let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      if (usuarios.some(u => u.usuario === usuario)) {
        alert("⚠️ El usuario ya existe.");
        return;
      }

      // 🔹 Solo Docente o Directivo
      let rol = null;
      if (claveRol === "prof123") rol = "Docente";
      else if (claveRol === "dir123") rol = "Directivo";
      else {
        alert("❌ Clave incorrecta. Solo docentes y directivos pueden registrarse.");
        return;
      }

      usuarios.push({ usuario, password, rol });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));

      alert(`✅ Usuario registrado con éxito como ${rol}`);
      window.location.href = "index.html";
    });
  </script>

</body>

</html>