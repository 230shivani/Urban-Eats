import React, { useEffect, useState, useRef, Component } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import bg5 from '../../assets/bg_5.jpg';
import { testimonialItem } from '../../utils';
import ComponentError from '../../Pages/Common/ComponentError';

const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<testimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<Slider>(null);

  const baseURL = import.meta.env.VITE_API_BASE_URL.replace(/\/+$/, '');

  useEffect(() => {
    const fetchTestimonials = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axiosInstance.get<testimonialItem[]>(
          `testimonials/showtestimonials`
        );
        console.log("Fetched testimonials:", res.data);
        if (res.data.length === 1) {
          setTestimonials(Array(3).fill(res.data[0]));
        } else {
          setTestimonials(res.data);
        }
      } catch (err: any) {
        setError('Failed to load testimonials.');
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, [baseURL]);

  const sliderSettings = {
    dots: true,
    arrows: true,
    infinite: true,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    afterChange: (index: number) => setCurrentSlide(index),
  };

  if (loading) {
    return (
      <div className="text-center py-10 text-white">
        Loading testimonials...
      </div>
    );
  }

  if (error) {
    return (
      <ComponentError />
    );
  }

  return (
    <section
      className="ftco-section testimony-section relative"
      style={{ backgroundImage: `url(${bg5})` }}
    >
      <div className="overlay" />
      <div className="container">
        <div className="row justify-content-center mb-2 pb-2">
          <div className="col-md-8 text-center heading-section heading-section-white ftco-animate">
            <span className="subheading text-green-400 text-sm font-semibold tracking-wider uppercase mb-1 block">What Our Customers Say</span>
            <h2 className="mb-2 text-white text-3xl font-bold leading-tight">Trusted by Thousands of Happy Customers</h2>
            <p className="text-gray-300 text-base max-w-2xl mx-auto">Discover why food lovers across the city choose us for their dining experience.</p>
          </div>
        </div>
        <div className="row ftco-animate justify-content-center">
          <div className="col-md-7 relative">
            <Slider
              ref={sliderRef}
              {...sliderSettings}
              className="carousel-testimony owl-carousel ftco-owl owl-loaded owl-drag"
            >
              {testimonials.map((item) => (
                <div key={item.testimonial_Id} className="item">
                  <div className="testimony-wrap text-center  rounded-2xl p-3 mx-4">
                    <div className="text">
                      {/* Quote Icon */}
                      <div className="mb-3">
                        <i className="fa fa-quote-left text-green-400 text-2xl opacity-80" />
                      </div>
                      
                      {/* Testimonial Text */}
                      <p className="mb-2 text-white text-sm leading-relaxed italic font-light px-2">
                        "{item.testimonial_text}"
                      </p>
                      
                      {/* Star Rating */}
                      <div className="flex justify-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <i
                            key={i}
                            className={`fa fa-star ${
                              i < (item.rating || 5)
                                ? "text-yellow-400"
                                : "text-gray-400"
                            } mx-1 text-lg`}
                          />
                        ))}
                      </div>
                      
                      {/* User Image with Enhanced Styling */}
                      <div className="relative mb-2">
                        <div
                          className="user-img mx-auto border-3 border-green-400 shadow-lg"
                          style={{
                            backgroundImage: `url(${baseURL}/${item.author_image})`,
                            width: '60px',
                            height: '60px',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '50%',
                            position: 'relative',
                          }}
                        >
                        </div>
                      </div>
                      
                      {/* Author Info */}
                      <div className="author-info">
                        <p className="name text-white font-bold text-lg mb-1">{item.author_name}</p>
                        <span className="position text-green-300 text-sm font-medium tracking-wide">{item.author_designation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
            {/* Enhanced Navigation Dots */}
            <div className="owl-dots flex justify-center mt-4">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  className={`owl-dot mx-2 transition-all duration-300 ${
                    currentSlide === idx ? 'active' : ''
                  }`}
                  onClick={() => sliderRef.current?.slickGoTo(idx)}
                >
                  <span 
                    className={`block w-3 h-3 rounded-full transition-all duration-300 ${
                      currentSlide === idx 
                        ? 'bg-green-400 scale-125 shadow-lg' 
                        : 'bg-white/40 hover:bg-white/60'
                    }`} 
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
