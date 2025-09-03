import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Ananya Singh",
    text: "Absolutely loved the saree! The quality of the fabric is top-notch, soft yet durable, and the embroidery work is so detailed that it truly feels like a premium piece. Delivery was surprisingly fast, and the packaging was neat and elegant. I wore it to a family function, and everyone couldn’t stop complimenting me.",
    rating: 5,
    location: "Lucknow",
  },
  {
    name: "Rohit Mehra",
    text: "The kurta I ordered fits perfectly and feels very premium on the skin. The stitching is flawless, and the fabric has a nice shine without being too flashy. I wore it to a festive event, and the comfort level made it even better. Definitely feels worth the price and I’ll be ordering again soon.",
    rating: 4,
    location: "Delhi",
  },
  {
    name: "Priya Sharma",
    text: "The lehenga I purchased is absolutely stunning. The design is modern yet traditional, and I received so many compliments at the wedding I attended. The fabric quality is rich, and the colors are vibrant without looking overdone. I felt like royalty wearing it, and it was surprisingly comfortable for long hours of celebration.",
    rating: 5,
    location: "Jaipur",
  },
  {
    name: "Vikram Patel",
    text: "This sherwani is one of the best purchases I’ve made for a wedding. The look is regal, and the material feels lightweight yet luxurious. It allowed me to move freely without feeling restricted. The attention to detail on the embroidery is commendable, and it truly stands out. Totally worth every penny spent on it.",
    rating: 5,
    location: "Ahmedabad",
  },
  {
    name: "Neha Verma",
    text: "I was really happy with the entire shopping experience. The customer service was responsive and helped me pick the right size. Delivery came on time, and the outfit looked even better in person than on the website. The stitching was neat, and overall it gave me confidence to shop here again for future occasions.",
    rating: 4,
    location: "Mumbai",
  },
  {
    name: "Aditya Jain",
    text: "The fabric quality of my purchase is quite decent. While it may not be the most luxurious material out there, it feels comfortable and looks elegant when worn. I think the value for money is fair, and I’m satisfied with how it turned out. It’s definitely a good choice for simple, everyday traditional wear.",
    rating: 4,
    location: "Chennai",
  },
];

const CustomerReviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const review = reviews[currentIndex];

  return (
    <section className="py-20 bg-[#F5E6D3] bg-opacity-30 relative">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-[#8B7355] mb-4">
            What Customers Say
          </h2>
          <p className="text-lg text-[#A0937C] max-w-2xl mx-auto">
            Real stories from our happy customers
          </p>
        </div>

        {/* Review Card */}
        <div
          key={review.name}
          className="bg-white p-10 shadow-md rounded-2xl transition-all duration-500 text-center"
        >
          <div className="flex justify-center mb-4">
            {[...Array(review.rating)].map((_, i) => (
              <Star
                key={i}
                className="w-6 h-6 text-[#E8B4A0] fill-current"
              />
            ))}
          </div>
          <p className="text-[#8B7355] mb-6 italic font-serif text-lg leading-relaxed">
            "{review.text}"
          </p>
          <div className="border-t border-[#F5E6D3] pt-4">
            <h4 className="font-medium text-[#8B7355]">{review.name}</h4>
            <p className="text-[#A0937C] text-sm">{review.location}</p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-3 shadow hover:bg-opacity-100"
        >
          ◀
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-3 shadow hover:bg-opacity-100"
        >
          ▶
        </button>
      </div>
    </section>
  );
};

export default CustomerReviews;
