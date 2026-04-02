import { useEffect, useState } from 'react';
import { getRecords } from '../api/recordApi';

export default function Reports() {
  const [records, setRecords] = useState([]);
  const [date, setDate] = useState('');

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getRecords();
    setRecords(res.data);
  };

  const filtered = records.filter(r =>
    date ? r.serviceDate.startsWith(date) : true
  );

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Daily Service Report</h2>

      <input
        type="date"
        className="border p-2 mb-4"
        onChange={e => setDate(e.target.value)}
      />

      <table className="w-full border">
        <thead className="bg-gray-700">
          <tr>
            <th className="border p-2">Date</th>
            <th className="border p-2">Car</th>
            <th className="border p-2">Service</th>
            <th className="border p-2">Price</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(r => (
            <tr key={r._id}>
              <td className="border p-2">
                {new Date(r.serviceDate).toLocaleDateString()}
              </td>
              <td className="border p-2">
                {r.car?.plateNumber}
              </td>
              <td className="border p-2">
                {r.service?.serviceName}
              </td>
              <td className="border p-2">
                {r.service?.servicePrice}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
