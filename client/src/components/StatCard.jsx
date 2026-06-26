function StatCard({
  title,
  value,
  icon,
  color = "blue",
}) {
  const colors = {
    blue: "from-blue-500 to-indigo-600",
    green: "from-green-500 to-emerald-600",
    red: "from-red-500 to-pink-600",
    yellow: "from-yellow-500 to-orange-500",
    purple: "from-purple-500 to-indigo-600",
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border">

      <div className="flex justify-between items-center">

        <div>
          <p className="text-gray-500 font-medium">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-2 text-slate-800">
            {value}
          </h2>
        </div>

        <div
          className={`h-16 w-16 rounded-2xl bg-gradient-to-r ${colors[color]} flex items-center justify-center text-white text-3xl shadow-lg`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

export default StatCard;