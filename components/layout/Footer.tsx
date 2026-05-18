export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 px-6 py-4 mt-auto">
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex gap-6">
          <a href="#" className="hover:text-blue-600 hover:underline">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 hover:underline">Terms & Conditions</a>
          <a href="#" className="hover:text-blue-600 hover:underline">Contact us</a>
        </div>
        <div className="flex items-center gap-3 text-gray-400">
          <span>Digital India</span>
          <span>|</span>
          <span>NIC</span>
          <span>|</span>
          <span>Gov.in</span>
        </div>
      </div>
    </footer>
  );
}