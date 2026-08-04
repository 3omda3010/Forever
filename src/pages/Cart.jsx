import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";

const Cart = () => {
  const { products, currency, delivery_fee, cartItems, setCartItems } =
    useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempCartData = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        const quantity = cartItems[items][item];
        if (quantity > 0) {
          const product = products.find(
            (productItem) => productItem._id === items,
          );

          if (product) {
            tempCartData.push({
              _id: items,
              size: item,
              quantity,
              product,
            });
          }
        }
      }
    }
    setCartData(tempCartData);
  }, [cartItems, products]);

  const updateQuantity = (itemId, size, value) => {
    setCartItems((prev) => {
      const next = structuredClone(prev);
      if (!next[itemId]?.[size]) return prev;

      next[itemId][size] += value;

      if (next[itemId][size] <= 0) {
        delete next[itemId][size];

        if (Object.keys(next[itemId]).length === 0) {
          delete next[itemId];
        }
      }

      return next;
    });
  };

  const removeItem = (itemId, size) => {
    setCartItems((prev) => {
      const next = structuredClone(prev);
      if (!next[itemId]?.[size]) return prev;

      delete next[itemId][size];

      if (Object.keys(next[itemId]).length === 0) {
        delete next[itemId];
      }

      return next;
    });
  };

  const subtotal = cartData.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const total = subtotal + delivery_fee;

  return (
    <div className="border-t pt-10">
      <Title text1="Your" text2="Cart" />

      {cartData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            Your cart is empty
          </h2>
          <p className="mt-2 text-gray-500">
            Add a few favorites to get started.
          </p>
          <Link
            to="/collection"
            className="mt-6 bg-black px-8 py-3 text-sm text-white transition hover:bg-gray-800"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-10 lg:flex-row">
          <div className="flex-1 space-y-4">
            {cartData.map((item) => (
              <div
                key={`${item._id}-${item.size}`}
                className="flex flex-col items-start justify-between gap-4 rounded-sm border border-gray-200 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.product.image[0]}
                    alt={item.product.name}
                    className="h-24 w-24 object-cover"
                  />
                  <div>
                    <h3 className="font-medium text-gray-800">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-gray-500">Size: {item.size}</p>
                    <p className="mt-1 text-sm text-gray-500">
                      {currency} {item.product.price}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300">
                    <button
                      onClick={() => updateQuantity(item._id, item.size, -1)}
                      className="px-3 py-2 text-lg"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.size, 1)}
                      className="px-3 py-2 text-lg"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="font-medium text-gray-800">
                      {currency} {item.product.price * item.quantity}
                    </p>
                    <button
                      onClick={() => removeItem(item._id, item.size)}
                      className="mt-2 flex items-center gap-1 text-sm text-gray-500 transition hover:text-black"
                    >
                      <img
                        src={assets.bin_icon}
                        alt="remove"
                        className="h-4 w-4"
                      />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit w-full border border-gray-200 p-6 lg:w-[320px]">
            <h2 className="mb-5 text-xl font-semibold">Order Summary</h2>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>
                  {currency} {subtotal}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>
                  {currency} {delivery_fee}
                </span>
              </div>
              <div className="flex justify-between border-t pt-3 font-semibold text-gray-800">
                <span>Total</span>
                <span>
                  {currency} {total}
                </span>
              </div>
            </div>

            <Link
              to="/place-order"
              className="mt-6 block w-full bg-black py-3 text-center text-sm text-white transition hover:bg-gray-800"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/collection"
              className="mt-3 block text-center text-sm text-gray-600 transition hover:text-black"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
