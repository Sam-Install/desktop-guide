import React from "react";

const Contact = () => {
  return (
    <div className="mt-24 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Contact Us
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

        {/* CONTACT INFO */}
        <div className="flex flex-col gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">Contact Info</h2>
            <p className="text-gray-700 mb-2">
              <span className="font-medium">Email:</span> info@dianiguide.com
            </p>
            <p className="text-gray-700 mb-2">
              <span className="font-medium">Phone:</span> +254 700 000 000
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Address:</span> Diani Beach, Kenya
            </p>
          </div>

          {/* MAP */}
          <div className="rounded-2xl overflow-hidden shadow-md">
            <iframe
              title="Diani Beach Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.909043508599!2d39.58338791477058!3d-4.318743996219219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f33f15fa1c3bb%3A0x481f3c7c0dbef2fb!2sDiani%20Beach%2C%20Kenya!5e0!3m2!1sen!2sus!4v1690000000000!5m2!1sen!2sus"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="rounded-2xl"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
