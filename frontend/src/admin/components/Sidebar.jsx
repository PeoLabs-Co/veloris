function Sidebar() {
  const menuItems = [
    "Dashboard",
    "Products",
    "Orders",
    "Customers",
    "Reports",
    "Settings",
  ];

  return (
   <aside className="flex min-h-screen w-64 flex-col justify-between bg-white shadow-sm">
      {/* Logo */}
      <div>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-blue-600">
            Veloris
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Commerce Suite
          </p>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4">
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li
                key={item}
                className={`cursor-pointer rounded-lg px-4 py-3 transition ${
                  index === 0
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Profile */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
            A
          </div>

          <div>
            <p className="font-medium">
              Admin
            </p>

            <p className="text-sm text-gray-500">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;