export default function MetricCard({ title, value, subText, icon }) {
  return (
    <div className="bg-[#111318] border border-[#2B2B2B] p-8 min-h-[190px] flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <p className="text-[#A1A1AA] tracking-[2px] text-sm font-semibold">
          {title}
        </p>

        <div className="text-[#F6E7B2]">{icon}</div>
      </div>

      <div>
        <h1 className="text-6xl font-bold text-[#F4E6B0] mb-2">{value}</h1>

        <p className="text-[#4ADE80] text-sm font-semibold">{subText}</p>
      </div>
    </div>
  );
}
