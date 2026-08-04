import React from "react";
import NewsletterBox from "../components/NewsletterBox";
import { assets } from "../assets/frontend_assets/assets";

const Contact = () => {
  return (
    <div className="space-y-24 py-10">
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">
            Contact Us
          </p>
          <span className="h-px flex-1 bg-gray-300" />
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <img
              src={assets.contact_img}
              alt="Contact desk"
              className="w-full rounded-[2rem] object-cover shadow-xl"
            />
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">
                  Our Store
                </h2>
                <p className="mt-4 text-gray-600">54709 Willms Station</p>
                <p className="text-gray-600">Suite 350, Washington, USA</p>
              </div>

              <div className="space-y-1 text-gray-600">
                <p>Tel: (415) 555-0132</p>
                <p>Email: admin@forever.com</p>
              </div>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">
                Careers at Forever
              </h3>
              <p className="mt-4 text-gray-600 leading-7">
                Learn more about our teams and job openings.
              </p>
              <button className="mt-8 inline-flex items-center justify-center rounded-full border border-black px-8 py-3 text-sm font-semibold text-black hover:bg-black hover:text-white transition">
                Explore Jobs
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <NewsletterBox />
        </div>
      </section>
    </div>
  );
};

export default Contact;
