import { useEffect, useState } from 'react';
import { createService, getServices } from '../api/serviceApi';

export default function Services() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({});

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getServices();
    setServices(res.data);
  };

  const submit = async (e) => {
    e.preventDefault();
    await createService(form);
    load();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Services</h2>

      <form onSubmit={submit} className="grid grid-cols-3 gap-2 mb-6">
        <input className="border p-2" placeholder="Code"
          onChange={e => setForm({ ...form, serviceCode: e.target.value })} />

        <input className="border p-2" placeholder="Name"
          onChange={e => setForm({ ...form, serviceName: e.target.value })} />

        <input className="border p-2" placeholder="Price"
          onChange={e => setForm({ ...form, servicePrice: e.target.value })} />

        <button className="col-span-3 bg-green-600 text-white p-2 rounded">
          Add Service
        </button>
      </form>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Code</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Price</th>
          </tr>
        </thead>
        <tbody>
          {services.map(s => (
            <tr key={s._id}>
              <td className="border p-2">{s.serviceCode}</td>
              <td className="border p-2">{s.serviceName}</td>
              <td className="border p-2">{s.servicePrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
