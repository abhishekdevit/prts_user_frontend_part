export default function Header() {
  return (
    <>
      <div className="bg-[#f8f8f8] border-b border-gray-200 py-1 px-6 flex items-center justify-between text-xs text-gray-600">
        <span className="flex items-center gap-1">
          <img src="/india-flag.png" alt="" className="h-4 w-4" />
          Government of India
        </span>
        <div className="flex items-center gap-4">
          <span>A- A A+</span>
          <span>|</span>
          <span>☀</span>
          <span>|</span>
          <span>Help</span>
          <span>|</span>
          <span>English ▾</span>
        </div>
      </div>

      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm">
            PCI
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-800">
              Pharmacy Council of India
            </p>
            <p className="text-xs text-gray-400 uppercase tracking-wide">
              A Statutory Body Under Ministry of Health & Family Welfare
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <a href="/login">
            <button className="px-4 py-1.5 text-sm border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition">
              Login
            </button>
          </a>
          <a href="/registration">
            <button className="px-4 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
              Registration
            </button>
          </a>
        </div>
      </div>
    </>
  );
}