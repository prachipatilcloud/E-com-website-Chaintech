const NavCard = ({ icon, title, subtitle, color, onClick }) => {
  const colorMap = {
    emerald: { bg: 'bg-emerald/10', text: 'text-emerald', hover: 'hover:border-l-emerald' },
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-500', hover: 'hover:border-l-blue-500' },
    purple: { bg: 'bg-purple-500/10', text: 'text-purple-500', hover: 'hover:border-l-purple-500' },
  };

  const colors = colorMap[color] || colorMap.emerald;

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 cursor-pointer border-l-4 border-l-transparent ${colors.hover} hover:shadow-md transition-all duration-200`}
    >
      <div
        className={`w-11 h-11 rounded-xl ${colors.bg} flex items-center justify-center text-lg flex-shrink-0`}
      >
        <span className={colors.text}>{icon}</span>
      </div>
      <div>
        <h3 className="font-inter font-semibold text-sm text-navy">{title}</h3>
        <p className="font-inter text-xs text-gray-400 mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
};

export default NavCard;
