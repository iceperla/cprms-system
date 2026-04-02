export default function Card({ title, description, onClick }) {
  return (
    <div
      onClick={onClick}
      className="
        cursor-pointer
        bg-slate-800
        p-6
        rounded-xl
        border border-slate-700
        hover:border-indigo-400
        hover:scale-[1.02]
        transition
      "
    >
      <h3 className="text-lg font-semibold text-indigo-300 mb-2">
        {title}
      </h3>
      <p className="text-slate-300 text-sm">
        {description}
      </p>
    </div>
  );
}
