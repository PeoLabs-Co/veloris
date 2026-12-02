function Header() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-8 py-4">
      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="text-sm text-gray-500">
          Welcome back, Admin
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-100">
          Generate Report
        </button>

        <button className="text-xl">
          🔔
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
            A
          </div>

          <div>
            <p className="font-medium">Admin</p>
            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;