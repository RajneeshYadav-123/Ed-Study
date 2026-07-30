import React from "react"
import copy from "copy-to-clipboard"
import { toast } from "react-hot-toast"
import { BsFillCaretRightFill } from "react-icons/bs"
import { FaShareSquare } from "react-icons/fa"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

import { addToCart } from "../../../Slice/cartSlice"
import { ACCOUNT_TYPE } from "../../../utils/constants"

function CourseDetailsCard({ course, setConfirmationModal, handleBuyCourse }) {
  const { user } = useSelector((state) => state.profile)
  const { token } = useSelector((state) => state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const {
    thumbnail: ThumbnailImage,
    price: CurrentPrice,
    _id: courseId,
  } = course

  const handleShare = () => {
    copy(window.location.href)
    toast.success("Link copied to clipboard")
  }

  const handleAddToCart = () => {
    if (user && user?.accountType === ACCOUNT_TYPE.INSTRUCTOR) {
      toast.error("You are an Instructor. You can't buy a course.")
      return
    }
    if (token) {
      dispatch(addToCart(course))
      return
    }
    setConfirmationModal({
      text1: "You are not logged in!",
      text2: "Please login to add To Cart",
      btn1Text: "Login",
      btn2Text: "Cancel",
      btn1Handler: () => navigate("/login"),
      btn2Handler: () => setConfirmationModal(null),
    })
  }

const isEnrolled = Array.isArray(course?.studentsEnrolled) && user?._id
  ? course.studentsEnrolled.map(id => id.toString()).includes(user._id.toString())
  : false
console.log("studentsEnrolled in course:", course?.studentsEnrolled);
console.log("user._id:", user?._id);
console.log("instructiions " , course?.instructions)

return (
  <div className="flex flex-col rounded-xl bg-richblack-800 border border-richblack-700 p-4 shadow-lg text-richblack-5 w-full max-w-[400px]">
    {/* Course Image */}
    <img
      src={ThumbnailImage}
      alt={course?.courseName}
      className="h-[200px] w-full rounded-lg object-cover"
    />

    {/* Price */}
    <div className="mt-6 text-2xl font-semibold px-2">Rs. {CurrentPrice}</div>

    {/* Buy/Add Buttons */}
    <div className="mt-4 flex flex-col gap-4 px-2">
      <button
        className="w-full bg-yellow-50 text-richblack-900 py-2 rounded-md font-semibold hover:bg-yellow-100 transition-all duration-200"
        onClick={
          isEnrolled
            ? () => navigate("/dashboard/enrolled-courses")
            : handleBuyCourse
        }
      >
        {isEnrolled ? "Go To Course" : "Buy Now"}
      </button>

      {!isEnrolled && (
        <button
          onClick={handleAddToCart}
          className="w-full bg-richblack-700 text-white border border-richblack-600 py-2 rounded-md hover:bg-richblack-600 transition-all duration-200"
        >
          Add to Cart
        </button>
      )}
    </div>

    {/* Guarantee */}
    <p className="mt-4 text-center text-sm text-richblack-200">
      30-Day Money-Back Guarantee
    </p>

    {/* Course Includes */}
    <div className="mt-6 px-2">
      <p className="text-[16px] font-semibold mb-2">This course includes:</p>
      <div className="flex flex-col gap-2 text-sm text-caribbeangreen-100">
        {course?.instructions?.map((item, i) => (
          <div className="flex items-start gap-2" key={i}>
            <BsFillCaretRightFill className="mt-[2px]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Share Button */}
    <div className="mt-6 text-center">
      <button
        className="flex items-center gap-2 text-yellow-100 hover:text-yellow-200 transition"
        onClick={handleShare}
      >
        <FaShareSquare size={16} /> Share
      </button>
    </div>
  </div>
)

}

export default CourseDetailsCard
