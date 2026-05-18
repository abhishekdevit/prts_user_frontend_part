export default function Header() {
  return (
    <>
      {/* Top bar — Government of India */}
      <div className="bg-white border-b border-gray-200 py-1 px-4 flex items-center justify-between text-xs text-gray-600">
        <span className="flex items-center gap-2">
          🇮🇳 Government of India
        </span>
        <div className="flex items-center gap-3">
          <span>A- A A+</span>
          <span>☀</span>
          <span>Help</span>
          <span>English ▾</span>
        </div>
      </div>

      {/* PCI bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/pci-logo.png" alt="PCI" className="h-10 w-10" />
          <div>
            <p className="font-semibold text-sm text-gray-800">
              Pharmacy Council of India
            </p>
            <p className="text-xs text-gray-500">
              A STATUTORY BODY UNDER MINISTRY OF HEALTH & FAMILY WELFARE
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-1.5 text-sm border border-blue-600 text-blue-600 rounded hover:bg-blue-50">
            Login
          </button>
          <button className="px-4 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700">
            Registration
          </button>
        </div>
      </div>
    </>
  );
}