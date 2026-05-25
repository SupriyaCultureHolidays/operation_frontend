function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
      <p className="text-gray-600 mb-8">Welcome to CHOPS Operations Dashboard</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Tours</h3>
          <p className="text-4xl font-bold text-blue-600">0</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Payments</h3>
          <p className="text-4xl font-bold text-green-600">0</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Vouchers</h3>
          <p className="text-4xl font-bold text-orange-600">0</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Errors</h3>
          <p className="text-4xl font-bold text-red-600">0</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Quick Links</h2>
        <ul className="space-y-2">
          <li><a href="/scheduler" className="text-blue-600 hover:underline">AI Scheduler Dashboard</a></li>
          <li><a href="/tours" className="text-blue-600 hover:underline">Tours Management</a></li>
          <li><a href="/payments" className="text-blue-600 hover:underline">Payments</a></li>
          <li><a href="/vouchers" className="text-blue-600 hover:underline">Vouchers</a></li>
        </ul>
      </div>
    </div>
  );
}

export default DashboardPage;
