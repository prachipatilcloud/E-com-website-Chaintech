const StatCard = ({ icon, label, value, color }) => {
  const colorMap = {
    emerald: { border: 'border-l-emerald', bg: 'bg-emerald/10', text: 'text-emerald' },
    blue: { border: 'border-l-blue-500', bg: 'bg-blue-500/10', text: 'text-blue-500' },
    purple: { border: 'border-l-purple-500', bg: 'bg-purple-500/10', text: 'text-purple-500' },
    orange: { border: 'border-l-orange-500', bg: 'bg-orange-500/10', text: 'text-orange-500' },
  };

  const colors = colorMap[color] || colorMap.emerald;

  return (
    <div
      className={`bg-white rounded-xl border border-gray-200 p-6 border-l-4 ${colors.border} hover:shadow-md transition-shadow duration-200`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center text-xl`}
        >
          <span className={colors.text}>{icon}</span>
        </div>
        <div>
          <p className="font-inter text-xs uppercase tracking-wider text-gray-400 font-medium">
            {label}
          </p>
          <p className="font-poppins font-bold text-2xl text-navy mt-0.5">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
