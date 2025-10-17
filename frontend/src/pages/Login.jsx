import { useState } from 'react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      if (res.ok) {
        const data = await res.json();
        alert('✅ Login exitoso');
        // Guarda el token en localStorage si el backend lo envía
        // localStorage.setItem('token', data.token);
        // Redirige al dashboard o página principal
        // window.location.href = '/dashboard';
      } else {
        alert('❌ Correo o contraseña incorrectos');
      }
    } catch (err) {
      console.error(err);
      alert('❌ Error en la solicitud');
    }
  };

  return (
    <div>
      <h2>Iniciar sesión</h2>
      <input
        type="email"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br />
      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}

export default Login;
