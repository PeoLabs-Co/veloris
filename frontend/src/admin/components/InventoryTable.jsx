import { useAdminProducts } from "../../hooks/useAdminProducts";
import DataLoader from "../../shared/components/DataLoader";

function InventoryTable() {
  const { data: products, loading, error } = useAdminProducts();

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">
            Inventory
          </h2>

          <p className="text-sm text-gray-500">
            Manage your products
          </p>
        </div>

        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          + Add Product
        </button>
      </div>


      <DataLoader error={error} loading={loading}>
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="border-b text-left text-sm text-gray-500">

                <th className="pb-3">
                  Product
                </th>

                <th className="pb-3">
                  Category
                </th>

                <th className="pb-3">
                  Stock
                </th>

                <th className="pb-3">
                  Status
                </th>

              </tr>
            </thead>


            <tbody>

              {products?.map((product) => (

                <tr
                  key={product.id}
                  className="border-b last:border-none"
                >

                  <td className="flex items-center gap-3 py-4">

                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-12 w-12 rounded-lg object-cover"
                    />

                    <span className="font-medium">
                      {product.title}
                    </span>

                  </td>


                  <td className="capitalize">
                    {product.category}
                  </td>


                  <td>
                    {product.in_stock}
                  </td>


                  <td>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        product.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {product.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      </DataLoader>

    </div>
  );
}

export default InventoryTable;