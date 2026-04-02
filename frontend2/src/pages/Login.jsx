import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({
    username: '',
    password: ''
  });

  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    // Accept ANY credentials
    if (form.username && form.password) {
      navigate('/dashboard');
    } else {
      alert('Please enter username and password');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <form
        onSubmit={submit}
        className="bg-black/80 border border-slate-700 rounded-xl p-6 w-80"
      >
        <h2 className="text-2xl font-bold text-indigo-400 mb-5 text-center">
          Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          className="
            w-full
            mb-4
            bg-slate-900
            border border-slate-700
            px-3 py-2
            rounded-lg
            text-slate-100
            placeholder-slate-400
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
          onChange={e =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="
            w-full
            mb-5
            bg-slate-900
            border border-slate-700
            px-3 py-2
            rounded-lg
            text-slate-100
            placeholder-slate-400
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
          onChange={e =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          type="submit"
          className="
            w-full
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            py-2
            rounded-lg
            transition
          "
        >
          Login
        </button>
      </form>
    </div>
  );
}
