import { useEffect, useState } from 'react';
import { createCar, getCars } from '../api/carApi';

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({});

  useEffect(() => {
    loadCars();
  }, []);

  const loadCars = async () => {
    const res = await getCars();
    setCars(res.data);
  };

  const submit = async (e) => {
    e.preventDefault();
    await createCar(form);
    loadCars();
  };

  return (
    <div className="p-4">
      <h2 className="text-xl mb-2">Register Car</h2>

      <form onSubmit={submit} className="grid gap-2">
        <input placeholder="Plate Number" onChange={e => setForm({...form, plateNumber: e.target.value})} />
        <input placeholder="Type" onChange={e => setForm({...form, type: e.target.value})} />
        <input placeholder="Model" onChange={e => setForm({...form, model: e.target.value})} />
        <input placeholder="Year" onChange={e => setForm({...form, manufacturingYear: e.target.value})} />
        <input placeholder="Driver Phone" onChange={e => setForm({...form, driverPhone: e.target.value})} />
        <input placeholder="Mechanic Name" onChange={e => setForm({...form, mechanicName: e.target.value})} />
        <button className="bg-green-600 text-white p-2">Save</button>
      </form>

      <ul className="mt-4">
        {cars.map(c => (
          <li key={c._id}>{c.plateNumber} - {c.model}</li>
        ))}
      </ul>
    </div>
  );
}
