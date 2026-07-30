import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import { FreeMode } from "swiper/modules";
import Course_Card from './Course_Card';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const CourseSlider = ({ Courses }) => {
  const swiperRef = useRef(null);

  return (
    <>
      {Courses?.length ? (
        <div className="w-[92%] lg:w-full">
          {/* Wrapper for small screen centering */}
          <div className="relative w-full max-w-[90%] mx-auto sm:max-w-full">
            {/* Left Button */}
            <button
              className="absolute z-10 left-[-8px] top-1/2 -translate-y-1/2 rounded-full bg-richblack-700 p-2 shadow-md hover:scale-105 transition-all"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <FaChevronLeft size={16} className="text-white" />
            </button>

            {/* Swiper */}
            <Swiper
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              loop={true}
              freeMode={true}
              spaceBetween={25}
              modules={[FreeMode]}
              centeredSlides={true}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  centeredSlides: true,
                },
                768: {
                  slidesPerView: 2,
                  centeredSlides: false,
                },
                1024: {
                  slidesPerView: 3,
                  centeredSlides: false,
                },
              }}
              className="w-full"
            >
              {Courses.map((course, i) => (
                <SwiperSlide key={i}>
                  <Course_Card course={course} Height={"h-[180px]"} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Right Button */}
            <button
              className="absolute z-10 right-[-8px] top-1/2 -translate-y-1/2 rounded-full bg-richblack-700 p-2 shadow-md hover:scale-105 transition-all"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <FaChevronRight size={16} className="text-white" />
            </button>
          </div>
        </div>
      ) : (
        <p className="text-xl text-richblack-5">No Course Found</p>
      )}
    </>
  );
};

export default CourseSlider;
