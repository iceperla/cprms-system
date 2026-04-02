import { useEffect, useState } from 'react';
import { createRecord, getRecords, deleteRecord } from '../api/recordApi';
import { getCars } from '../api/carApi';
import { getServices } from '../api/serviceApi';

export default function ServiceRecords() {
  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    car: '',
    service: '',
    serviceDate: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [recordsRes, carsRes, servicesRes] = await Promise.all([
      getRecords(),
      getCars(),
      getServices()
    ]);

    setRecords(recordsRes.data);
    setCars(carsRes.data);
    setServices(servicesRes.data);
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!form.car || !form.service || !form.serviceDate) {
      alert('Please complete all fields');
      return;
    }

    await createRecord(form);
    loadData();

    setForm({
      car: '',
      service: '',
      serviceDate: ''
    });
  };

  return (
    <div className="min-h-screen bg-black p-6 text-slate-100">
      <h2 className="text-xl font-bold text-indigo-400 mb-4">
        Service Records
      </h2>

      {/* ADD RECORD FORM */}
      <form
        onSubmit={submit}
        className="bg-black/80 border border-slate-700 rounded-xl p-5 space-y-4 max-w-lg mb-8"
      >
        {/* CAR */}
        <select
          value={form.car}
          onChange={e => setForm({ ...form, car: e.target.value })}
          className="w-full bg-slate-900 border border-slate-700 p-2 rounded"
        >
          <option value="">Select Car</option>
          {cars.map(car => (
            <option key={car._id} value={car._id}>
              {car.plateNumber} – {car.model}
            </option>
          ))}
        </select>

        {/* SERVICE */}
        <select
          value={form.service}
          onChange={e => setForm({ ...form, service: e.target.value })}
          className="w-full bg-slate-900 border border-slate-700 p-2 rounded"
        >
          <option value="">Select Service</option>
          {services.map(service => (
            <option key={service._id} value={service._id}>
              {service.serviceName} (${service.servicePrice})
            </option>
          ))}
        </select>

        {/* DATE */}
        <input
          type="date"
          value={form.serviceDate}
          onChange={e =>
            setForm({ ...form, serviceDate: e.target.value })
          }
          className="w-full bg-slate-900 border border-slate-700 p-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded transition"
        >
          Add Service Record
        </button>
      </form>

      {/* RECORDS LIST */}
      <div className="space-y-3">
        {records.map(record => (
          <div
            key={record._id}
            className="border border-slate-700 rounded p-4 flex justify-between items-center"
          >
            <div>
              <div className="font-medium">
                {record.car?.plateNumber} — {record.service?.serviceName}
              </div>
              <div className="text-sm text-slate-400">
                {new Date(record.serviceDate).toLocaleDateString()} | $
                {record.service?.servicePrice}
              </div>
            </div>

            <button
              onClick={() => deleteRecord(record._id)}
              className="text-red-400 hover:text-red-500 text-sm"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
