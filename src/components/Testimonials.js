import React, { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote: 'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      author: 'John Smith',
      role: 'Marketing Director at XYZ Corp'
    },
    {
      id: 2,
      quote: 'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      author: 'John Smith',
      role: 'Marketing Director at XYZ Corp'
    },
    {
      id: 3,
      quote: 'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      author: 'John Smith',
      role: 'Marketing Director at XYZ Corp'
    },
    {
      id: 4,
      quote: 'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      author: 'John Smith',
      role: 'Marketing Director at XYZ Corp'
    },
    {
      id: 5,
      quote: 'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      author: 'John Smith',
      role: 'Marketing Director at XYZ Corp'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials-block">
          <div className="testimonials-content">
            <div className="testimonials-cards">
              <div 
                className="testimonials-cards-wrapper" 
                style={{ transform: `translateX(calc(50% - ${currentIndex * (606 + 50) + 303}px))` }}
              >
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="testimonial-card">
                    <div className="testimonial-bubble">
                      <div className="bubble-rectangle">
                        <div className="bubble-polygon"></div>
                        <p className="testimonial-quote">{testimonial.quote}</p>
                      </div>
                    </div>
                    <p className="testimonial-author">{testimonial.author} {testimonial.role}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="testimonials-navigation">
              <button className="arrow-left" onClick={prevTestimonial}>
                <div className="arrow-circle"></div>
                <div className="arrow-line"></div>
              </button>
              <div className="navigation-stars">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`star ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => goToTestimonial(index)}
                  />
                ))}
              </div>
              <button className="arrow-right" onClick={nextTestimonial}>
                <div className="arrow-circle"></div>
                <div className="arrow-line"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

