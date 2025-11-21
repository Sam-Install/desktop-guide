import React from "react";
import ab from '../assets/about.jpg'

const About = () => {
  return (
    <div className="mt-24 px-4 sm:px-6 lg:px-8">
     <section className="flex flex-col sm:flex-row items-center justify-center gap-8 py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl">
  
  {/* IMAGE */}
  <div className="w-full sm:w-1/2 flex justify-center">
    <img
      src={ab}
      alt="Diani About"
      className="w-full max-w-md h-auto rounded-xl shadow-lg object-cover"
    />
  </div>

  {/* TEXT */}
  <div className="w-full sm:w-1/2">
    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-800">
      About DianiGuide
    </h2>
    <p className="text-gray-700 text-lg leading-relaxed">
      DianiGuide is your ultimate travel companion for exploring Diani Beach. We provide verified Airbnbs, hotels, restaurants, beaches, and events, ensuring a safe and memorable experience. With local expertise, trusted reviews, and seamless booking, we connect visitors to the best of Diani. Discover hidden gems, plan your stay, and enjoy unforgettable moments.
    </p>
  </div>

</section>

      {/* MISSION & VISION */}
      <section className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold  text-center mt-16">Our Mission & Vision</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-20">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
            <p className="text-gray-700">
              To make exploring Diani Beach easy, fun, and trustworthy by providing verified listings, local insights, and seamless booking experiences.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
            <p className="text-gray-700">
              To become the most trusted and comprehensive travel guide for Diani Beach, connecting visitors with memorable experiences and local treasures.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center mt-16">Why Choose DianiGuide?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <TrustCard
            title="Verified Listings"
            text="All Airbnbs, hotels, and experiences are carefully vetted for quality and safety."
          />
          <TrustCard
            title="Local Expertise"
            text="Our team knows Diani inside out, guiding you to the best spots."
          />
          <TrustCard
            title="Trusted Reviews"
            text="Read real guest feedback and ratings before booking."
          />
          <TrustCard
            title="Easy Booking"
            text="Book directly on DianiGuide without hidden fees or surprises."
          />
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="text-center py-16 bg-gray-300 rounded-2xl mt-20">
        <h2 className="text-3xl text-green-400 font-bold mb-4">Start Exploring Diani Today!</h2>
        <p className="mb-6 text-blue-600">Find your perfect stay, experience, or activity with ease.</p>
        <a
          href="/explore"
          className="px-6 py-3 bg-orange-400 rounded-full font-medium hover:bg-blue-700 transition"
        >
          Explore Now
        </a>
      </section>
    </div>
  );
};

export default About;

/* TRUST CARD COMPONENT */
const TrustCard = ({ title, text }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-700">{text}</p>
    </div>
  );
};
