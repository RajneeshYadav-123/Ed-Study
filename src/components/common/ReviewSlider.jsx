import React, { useEffect, useState } from "react"

import { Swiper, SwiperSlide } from "swiper/react"

import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/pagination"
import "../../App.css"
import { FaStar } from "react-icons/fa"
import { Autoplay, FreeMode, Pagination } from "swiper/modules"

import { apiConnector } from "../../services/apiConnector"
import { ratingsEndpoints } from "../../services/apis"
import ReactStars from "react-stars"

function ReviewSlider() {
  const [reviews, setReviews] = useState([])
  const truncateWords = 12

  useEffect(() => {
    (async () => {
      const { data } = await apiConnector(
        "GET",
        ratingsEndpoints.REVIEWS_DETAILS_API
      )
      if (data?.success) {
        setReviews(data?.data)
      }
    })()
  }, [])

  console.log(reviews)

  return (
    <div className="text-white">
      <div className="my-[50px] h-[184px] max-w-maxContentTab lg:max-w-maxContent">
<div className="w-full px-4 sm:px-6 md:px-12">
<Swiper
  loop={true}
  freeMode={true}
  autoplay={{ delay: 1800, disableOnInteraction: false }}
  spaceBetween={20}
  modules={[FreeMode, Pagination, Autoplay]}
  breakpoints={{
    0: {
      slidesPerView: 2,
      centeredSlides: true,
    },
    640: {
      slidesPerView: 2,
      centeredSlides: true,
    },
    768: {
      slidesPerView: 2.5,
      centeredSlides: false,
    },
    1024: {
      slidesPerView: 4,
      centeredSlides: true,
    },
  }}
  className="w-full"
>

    {reviews.map((review, i) => (
      <SwiperSlide key={i} className="!h-auto">
        <div className="flex flex-col gap-3 bg-richblack-800 p-3 text-[14px] text-richblack-25 overflow-hidden rounded-md min-h-[200px]">
          <div className="flex items-center gap-4">
            <img
              src={
                review?.user?.image ||
                `https://api.dicebear.com/5.x/initials/svg?seed=${review?.user?.firstName} ${review?.user?.lastName}`
              }
              alt="user"
              className="h-9 w-9 rounded-full object-cover"
            />
            <div>
              <h1 className="font-semibold text-richblack-5">
                {review?.user?.firstName} {review?.user?.lastName}
              </h1>
              <h2 className="text-[12px] font-medium text-richblack-500">
                {review?.course?.courseName}
              </h2>
            </div>
          </div>
          <p>
            {review.review.split(" ").length > truncateWords
              ? `${review.review.split(" ").slice(0, truncateWords).join(" ")} ...`
              : review.review}
          </p>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-yellow-100">{review.rating.toFixed(1)}</h3>
            <ReactStars
              count={5}
              value={review.rating}
              size={20}
              edit={false}
              activeColor="#ffd700"
              emptyIcon={<FaStar />}
              fullIcon={<FaStar />}
            />
          </div>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</div>

      </div>
    </div>
  )
}

export default ReviewSlider
