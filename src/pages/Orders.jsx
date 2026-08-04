import React, { useContext } from "react";
import { Link } from "react-router";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";

const Orders = () => {
  const { orders, currency } = useContext(ShopContext);

  return (
    <div className="border-t pt-10">
      <Title text1="My" text2="Orders" />

      {orders.length === 0 ? (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            No orders yet
          </h2>
          <p className="max-w-md text-gray-500">
            Your orders will appear here once you place them.
          </p>
          <Link
            to="/collection"
            className="mt-4 inline-block rounded-sm bg-black px-8 py-3 text-sm text-white transition hover:bg-gray-800"
          >
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-sm border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-500">Order ID: {order.id}</p>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {order.status}
                  </h2>
                </div>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString("en-US", {
                    weekday: "short",
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>

              <div className="space-y-4">
                {order.items.map((item) => (
                  <div
                    key={`${item._id}-${item.size}`}
                    className="grid gap-4 border-b border-gray-100 pb-4 sm:grid-cols-[96px_1fr_1fr] sm:items-center"
                  >
                    <img
                      src={item.product.image[0]}
                      alt={item.product.name}
                      className="h-24 w-24 rounded-sm object-cover"
                    />
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity} · Size: {item.size}
                      </p>
                      <p className="text-sm text-gray-500">
                        Payment:{" "}
                        {order.paymentMethod === "cod"
                          ? "COD"
                          : order.paymentMethod === "stripe"
                            ? "Stripe"
                            : "Razorpay"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">
                        {currency} {item.product.price * item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-4 text-sm text-gray-600">
                <div>
                  <p>
                    Subtotal: {currency} {order.subtotal}
                  </p>
                  <p>
                    Shipping: {currency} {order.delivery_fee}
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    Total: {currency} {order.total}
                  </p>
                </div>
                <button className="rounded-sm border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50">
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
