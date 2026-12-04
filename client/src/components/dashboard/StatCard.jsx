
export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
}) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">{title}</p>
        <div className="bg-[#f7f0e1] text-[#9c7735] p-3 rounded-xl">
          <Icon size={21} />
        </div>
      </div>

      <h3 className="text-3xl font-bold mt-5">{value}</h3>
      <p className="text-xs text-gray-400 mt-2">{subtitle}</p>
    </div>
  )
}
