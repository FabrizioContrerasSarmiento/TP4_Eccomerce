import Image from "next/image";

function getStatusClasses(status) {
  switch (status) {
    case "Pending":
      return "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30";

    case "Processing":
      return "bg-blue-500/20 text-blue-300 border border-blue-500/30";

    case "Shipped":
      return "bg-purple-500/20 text-purple-300 border border-purple-500/30";

    case "Delivered":
      return "bg-green-500/20 text-green-300 border border-green-500/30";

    case "Cancelled":
      return "bg-red-500/20 text-red-300 border border-red-500/30";

    default:
      return "bg-slate-500/20 text-slate-300 border border-slate-500/30";
  }
}

export default function OrderCard({ order }) {
  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-black/30 p-6">
      <div className="mb-6 flex flex-col gap-4 border-b border-cyan-500/20 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-cyan-300">
            Order #{order.orderNumber ?? order._id.slice(-6)}
          </h3>

          <p className="text-sm text-slate-400">
            {new Date(order.createdAt).toLocaleDateString()}
          </p>

          <span
            className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
              order.status || "Pending",
            )}`}
          >
            {order.status || "Pending"}
          </span>
        </div>

        <p className="text-xl sm:text-2xl font-bold text-white">
          ${order.total.toLocaleString()}
        </p>
      </div>

      <div className="space-y-5">
        {order.products.map((product, index) => (
          <div
            key={index}
            className="flex flex-col gap-6 rounded-xl border border-cyan-500/10 bg-white/5 p-5 md:flex-row"
          >
            <Image
              src={`/images/products/${product.image}`}
              alt={product.name}
              width={220}
              height={140}
              className="h-auto w-full rounded-xl object-cover md:w-[220px]"
            />

            <div className="flex-1">
              <h4 className="mb-3 text-lg sm:text-xl font-semibold text-white">
                {product.name}
              </h4>

              <div className="grid grid-cols-1 gap-y-2 text-sm text-slate-300 sm:grid-cols-2">
                <p>
                  <span className="text-cyan-300">Energy:</span>{" "}
                  {product.energy}
                </p>

                <p>
                  <span className="text-cyan-300">Wheel:</span> {product.wheel}
                </p>

                <p>
                  <span className="text-cyan-300">Interior:</span>{" "}
                  {product.interior}
                </p>

                <p>
                  <span className="text-cyan-300">Dashboard:</span>{" "}
                  {product.dashboard}
                </p>

                <p>
                  <span className="text-cyan-300">Quantity:</span>{" "}
                  {product.quantity}
                </p>

                <p>
                  <span className="text-cyan-300">Price:</span> $
                  {product.price.toLocaleString("es-AR")}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
