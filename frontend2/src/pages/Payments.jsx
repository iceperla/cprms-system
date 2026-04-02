import { useEffect, useState } from 'react';
import { createPayment } from '../api/paymentApi';
import { getCars } from '../api/carApi';

export default function Payments() {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({
    car: '',
    amountPaid: '',
    paymentDate: ''
  });

  useEffect(() => {
    loadCars();
  }, []);

  const loadCars = async () => {
    const res = await getCars();
    setCars(res.data);
  };

  const submit = async (e) => {
    e.preventDefault();
    await createPayment(form);
    alert('Payment saved');
  };

  return (
    <div className="bg-black min-h-screen p-6 text-slate-100">
      <h2 className="text-xl font-bold text-indigo-400 mb-4">
        Payments
      </h2>

      <form onSubmit={submit} className="space-y-3 max-w-md">
        <select
          className="bg-slate-900 border border-slate-700 p-2 rounded w-full"
          onChange={e => setForm({ ...form, car: e.target.value })}
        >
          <option value="">Select Car</option>
          {cars.map(c => (
            <option key={c._id} value={c._id}>
              {c.plateNumber} – {c.model}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount Paid"
          className="bg-slate-900 border border-slate-700 p-2 rounded w-full"
          onChange={e =>
            setForm({ ...form, amountPaid: e.target.value })
          }
        />

        <input
          type="date"
          className="bg-slate-900 border border-slate-700 p-2 rounded w-full"
          onChange={e =>
            setForm({ ...form, paymentDate: e.target.value })
          }
        />

        <button className="bg-indigo-600 px-4 py-2 rounded">
          Save Payment
        </button>
      </form>
    </div>
  );
}
