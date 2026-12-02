function SummaryCard({
  title,
  value,
  change = "0%",
  positive = true,
}) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {value}
          </h2>
        </div>

        <div className="text-2xl">
          📊
        </div>
      </div>

      <p
        className={`mt-4 text-sm font-medium ${
          positive ? "text-green-600" : "text-red-600"
        }`}
      >
        {change}
      </p>
    </div>
  );
}

export default SummaryCard;