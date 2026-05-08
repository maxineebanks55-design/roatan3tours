import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function AdminLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const ok = await login(user, password);
    setLoading(false);
    if (!ok) {
      setError("Credenciales inválidas");
      return;
    }
    navigate("/adminpanel");
  };

  return (
    <section className="mx-auto mt-16 max-w-md rounded-3xl border border-white/60 bg-white/70 p-8 shadow-sm backdrop-blur-xl">
      <h1 className="text-2xl font-bold">Login Administrativo</h1>
      <p className="mt-2 text-sm text-slate-600">
        Validación directa contra Supabase en texto plano para esta fase.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        <input
          value={user}
          onChange={(event) => setUser(event.target.value)}
          placeholder="Usuario"
          className="w-full rounded-xl border border-slate-300 px-3 py-2"
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Contraseña"
          className="w-full rounded-xl border border-slate-300 px-3 py-2"
        />
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-cyan-700 px-4 py-2 font-semibold text-white"
        >
          {loading ? "Validando..." : "Ingresar"}
        </button>
      </form>
    </section>
  );
}
