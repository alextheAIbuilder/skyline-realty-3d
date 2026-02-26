export default function Footer() {
  return (
    <footer className="bg-[#0a1628] border-t border-sky-500/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-4">Skyline <span className="text-sky-400">Realty</span></h3>
            <p className="text-sm text-gray-500">Premium properties in prime locations since 2005.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Services</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Residential Sales</li>
              <li>Commercial Leasing</li>
              <li>Property Management</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Offices</h4>
            <p className="text-sm text-gray-500">Manhattan, NY<br/>Miami, FL<br/>Los Angeles, CA</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Contact</h4>
            <p className="text-sm text-gray-500">(888) 555-0180<br/>info@skylinerealty.com</p>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
          © 2025 Skyline Realty Group. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
