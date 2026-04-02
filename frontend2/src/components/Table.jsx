export default function Table({ headers, children }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700">
      <table className="w-full">
        <thead className="bg-slate-800">
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-4 py-3 text-left text-slate-200 font-medium"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="bg-slate-900">
          {children}
        </tbody>
      </table>
    </div>
  );
}
