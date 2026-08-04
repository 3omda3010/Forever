import React, { useContext, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";

const PlaceOrder = () => {
  const { products, currency, delivery_fee, cartItems, placeOrder } =
    useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const navigate = useNavigate();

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

  const subtotal = useMemo(
    () =>
      cartData.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      ),
    [cartData],
  );

  const total = useMemo(
    () => subtotal + delivery_fee,
    [subtotal, delivery_fee],
  );

  const handlePlaceOrder = () => {
    if (cartData.length === 0) return;

    placeOrder({
      items: cartData,
      customer: {
        firstName,
        lastName,
        email,
        address,
        city,
        region,
        postalCode,
        country,
        phone,
      },
      paymentMethod,
      subtotal,
      delivery_fee,
      total,
    });

    navigate("/orders");
  };

  return (
    <div className="border-t pt-10">
      {cartData.length === 0 ? (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            No items in your cart
          </h2>
          <p className="max-w-md text-gray-500">
            Add products to your cart first, then come back here to complete
            your order.
          </p>
          <Link
            to="/collection"
            className="mt-4 inline-block rounded-sm bg-black px-8 py-3 text-sm text-white transition hover:bg-gray-800"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1.8fr_1fr]">
          <div className="space-y-8">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-3">
                <h1 className="text-xl font-semibold uppercase tracking-wide text-gray-900">
                  Delivery Information
                </h1>
                <span className="h-[1px] flex-1 bg-gray-900/10 ml-4"></span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-black"
                  placeholder="First Name"
                />
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-black"
                  placeholder="Last Name"
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-black"
                  placeholder="Email"
                  type="email"
                />
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-black"
                  placeholder="Address"
                />
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-black"
                  placeholder="City"
                />
                <input
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-black"
                  placeholder="State"
                />
                <input
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-black"
                  placeholder="Postal Code"
                />
                <input
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-black"
                  placeholder="Country"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="sm:col-span-2 rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-black"
                  placeholder="Phone"
                  type="tel"
                />
              </div>
            </div>

            <div>
              <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-3">
                <h2 className="text-xl font-semibold uppercase tracking-wide text-gray-900">
                  Cart Totals
                </h2>
                <span className="h-[1px] flex-1 bg-gray-900/10 ml-4"></span>
              </div>

              <div className="space-y-3 rounded-sm border border-gray-200 bg-white p-6 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>
                    {currency} {subtotal}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span>
                    {currency} {delivery_fee}
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-4 text-base font-semibold text-gray-900">
                  <span>Total</span>
                  <span>
                    {currency} {total}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-3">
                <h2 className="text-xl font-semibold uppercase tracking-wide text-gray-900">
                  Payment Method
                </h2>
                <span className="h-[1px] flex-1 bg-gray-900/10 ml-4"></span>
              </div>

              <div className="grid gap-4">
                <label
                  className={`flex items-center gap-3 rounded-sm border p-4 ${paymentMethod === "stripe" ? "border-black bg-black/5" : "border-gray-300 bg-white"}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="stripe"
                    checked={paymentMethod === "stripe"}
                    onChange={() => setPaymentMethod("stripe")}
                    className="h-4 w-4"
                  />
                  <img src={assets.stripe_logo} alt="stripe" className="h-6" />
                </label>

                <label
                  className={`flex items-center gap-3 rounded-sm border p-4 ${paymentMethod === "razorpay" ? "border-black bg-black/5" : "border-gray-300 bg-white"}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="razorpay"
                    checked={paymentMethod === "razorpay"}
                    onChange={() => setPaymentMethod("razorpay")}
                    className="h-4 w-4"
                  />
                  <img
                    src={assets.razorpay_logo}
                    alt="razorpay"
                    className="h-6"
                  />
                </label>

                <label
                  className={`flex items-center gap-3 rounded-sm border p-4 ${paymentMethod === "cod" ? "border-black bg-black/5" : "border-gray-300 bg-white"}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="h-4 w-4"
                  />
                  <span className="text-sm font-medium uppercase tracking-wide">
                    Cash on delivery
                  </span>
                </label>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full rounded-sm bg-black px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-gray-800"
            >
              Place Order
            </button>

            <div className="rounded-sm border border-gray-200 bg-white p-5 text-sm text-gray-500">
              <p className="font-semibold text-gray-900">Order summary</p>
              <p className="mt-2">
                {cartData.length} item{cartData.length > 1 ? "s" : ""} ready for
                checkout.
              </p>
              <p className="mt-2">
                Payment method:{" "}
                {paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : paymentMethod === "stripe"
                    ? "Stripe"
                    : "Razorpay"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaceOrder;
