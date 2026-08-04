import React from "react";
import NewsletterBox from "../components/NewsletterBox";
import { assets } from "../assets/frontend_assets/assets";

const About = () => {
  return (
    <div className="space-y-24 py-10">
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start">
          <div className="lg:w-1/2">
            <img
              src={assets.about_img}
              alt="About Forever"
              className="w-full rounded-[2rem] object-cover shadow-xl"
            />
          </div>

          <div className="lg:w-1/2 space-y-6">
            <div className="flex items-center gap-4">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">
                About Us
              </p>
              <span className="h-px flex-1 bg-gray-300" />
            </div>

            <div className="space-y-5 text-gray-700">
              <p className="text-lg leading-8">
                Forever was born out of a passion for innovation and a desire to
                revolutionize the way people shop online. Our journey began with
                a simple idea: to provide a platform where customers can easily
                discover, explore, and purchase a wide range of products from
                the comfort of their homes.
              </p>
              <p className="leading-8">
                Since our inception, we’ve worked tirelessly to curate a diverse
                selection of high-quality products that cater to every taste and
                preference. From fashion and beauty to electronics and home
                essentials, we offer an extensive collection sourced from
                trusted brands and suppliers.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-base font-semibold text-gray-900">
                Our Mission
              </p>
              <p className="leading-8 text-gray-700">
                Our mission at Forever is to empower customers with choice,
                convenience, and confidence. We’re dedicated to providing a
                seamless shopping experience that exceeds expectations, from
                browsing and ordering to delivery and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10 flex items-center gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">
              Why Choose Us
            </p>
            <span className="h-px flex-1 bg-gray-300" />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Quality Assurance
              </h3>
              <p className="text-sm leading-7 text-gray-500">
                We meticulously select and vet each product to ensure it meets
                our stringent quality standards.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Convenience
              </h3>
              <p className="text-sm leading-7 text-gray-500">
                With our user-friendly interface and hassle-free ordering
                process, shopping has never been easier.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Exceptional Customer Service
              </h3>
              <p className="text-sm leading-7 text-gray-500">
                Our team of dedicated professionals is here to assist you the
                way, ensuring your satisfaction is our top priority.
              </p>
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

export default About;
