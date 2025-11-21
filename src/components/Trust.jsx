import React from 'react'
import lc from '../assets/locals.jpeg'
import bk from '../assets/booking.jpeg'

const Trust = () => {
  return (
    <section className="mt-20 px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold mb-8 text-center">Why Trust DianiGuide</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <TrustCard
          image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80"
          title="Verified Listings"
          text="We only list vetted Airbnbs, hotels, and experiences to ensure your stay is safe and enjoyable."
        />
        <TrustCard
          image={lc}
          title="Local Expertise"
          text="Our team knows Diani inside out, so we guide you to the best hidden gems and popular spots."
        />
        <TrustCard
          image="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80"
          title="Trusted Reviews"
          text="Read real feedback from guests who have stayed or visited Diani through our platform."
        />
        <TrustCard
          image={bk}
          title="Easy Booking"
          text="Book your stay or experience directly through DianiGuide without hidden fees or surprises."
        />
      </div>
    </section>
  )
}

export default Trust

const TrustCard = ({ image, title, text }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img src={image} alt={title} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-gray-700">{text}</p>
      </div>
    </div>
  )
}
