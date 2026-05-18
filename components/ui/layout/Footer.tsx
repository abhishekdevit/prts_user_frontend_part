export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex gap-4">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms & Conditions</a>
          <a href="#" className="hover:underline">Contact us</a>
        </div>
        <div className="flex items-center gap-3">
          {/* Govt logos — images rakhna yahan */}
          <span className="text-xs text-gray-400">Digital India</span>
        </div>
      </div>
    </footer>
  );
}