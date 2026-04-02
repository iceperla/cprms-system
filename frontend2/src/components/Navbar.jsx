import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-slate-800 border-b border-slate-700 px-6 py-3 flex gap-6">
      <a className="text-indigo-300 hover:text-indigo-400" href="/dashboard">Dashboard</a>
      <a className="text-slate-300 hover:text-white" href="/cars">Cars</a>
      <a className="text-slate-300 hover:text-white" href="/services">Services</a>
      <a className="text-slate-300 hover:text-white" href="/records">Records</a>
      <a className="text-slate-300 hover:text-white" href="/payments">Payments</a>
      <a className="text-slate-300 hover:text-white" href="/reports">Reports</a>
    </nav>
  );
}

