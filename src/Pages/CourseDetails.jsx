import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import { buyCourse } from "../services/operations/studentsFeaturesApi"
import { fetchCourseDetails } from "../services/operations/courseDetailsApi"
import GetAvgRating from "../utils/avgRating"
import Error from "./Error"
import ConfirmationModal from "../components/common/ConfirmationModal"
import RatingStars from "../components/common/RatingStars"
import { formatDate } from "../services/formateDate"
import CourseDetailsCard from "../components/core/Course/CourseDetailsCard"
import { FaUsers } from "react-icons/fa"
import { MdOutlineLanguage } from "react-icons/md"

const CourseDetails = () => {
  const { user } = useSelector((state) => state.profile)
  const { token } = useSelector((state) => state.auth)
  const { loading } = useSelector((state) => state.profile)
  const { paymentLoading } = useSelector((state) => state.course)

  const [loadingf, setloadingf] = useState(true)
  const [courseDetails, setCourseDetails] = useState(null)
  const [confirmationModal, setConfirmationModal] = useState(null)
  const [avgReviewCount, setAverageReviewCount] = useState(0)
  const [totalNoOfLectures, setTotalNoOfLectures] = useState(0)
  const [isActive, setIsActive] = useState([])

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { courseId } = useParams()

  useEffect(() => {
    const getCourseFullDetails = async () => {
      try {
        const result = await fetchCourseDetails(courseId, token)
        const { courseDetails } = result
        console.log("📦 Course Details:", courseDetails)
        setCourseDetails(courseDetails)
      } catch (error) {
        console.log("❌ Could not fetch course details")
        setCourseDetails(null)
      } finally {
        setloadingf(false)
      }
    }
    getCourseFullDetails()
  }, [courseId])

  useEffect(() => {
    if (!loadingf && courseDetails?.ratingAndReviews) {
      const count = GetAvgRating(courseDetails.ratingAndReviews)
      setAverageReviewCount(count)
    }
  }, [courseDetails, loadingf])

  useEffect(() => {
    if (!loadingf && courseDetails?.courseContent) {
      let lectures = 0
      courseDetails.courseContent.forEach((sec) => {
        lectures += sec?.subSection?.length || 0
      })
      setTotalNoOfLectures(lectures)
    }
  }, [courseDetails, loadingf])

  const handleActive = (id) => {
    setIsActive(
      !isActive.includes(id)
        ? isActive.concat(id)
        : isActive.filter((e) => e !== id)
    )
  }

  const handleBuyCourse = () => {
    if (token) {
      buyCourse(token, [courseId], user, navigate, dispatch)
    } else {
      setConfirmationModal({
        text1: "You are not Logged in",
        text2: "Please login to purchase the course",
        btn1Text: "Login",
        btn2Text: "Cancel",
        btn1Handler: () => navigate("/login"),
        btn2Handler: () => setConfirmationModal(null),
      })
    }
  }

  if (loading || loadingf || !courseDetails) {
    return <div className="text-white p-10">Loading...</div>
  }

  const {
    courseName,
    courseDescription,
    whatYouWillLearn,
    courseContent,
    ratingAndReviews,
    instructor,
    studentsEnrolled,
    createdAt,
    totalDuration,
    category,
  } = courseDetails

  return (
    <div className="text-white px-4 md:px-10 mt-12 py-8 max-w-[1200px] mx-auto w-11/12">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1 space-y-6">
          <div className="text-sm text-richblack-300">
            Home / Learning /{" "}
            <span className="text-yellow-100">{category?.name}</span>
          </div>

          <div>
            <h1 className="text-3xl font-bold text-richblack-5">{courseName}</h1>
            <p className="text-lg text-richblack-200">{courseDescription}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-yellow-100 text-sm">
            <span className="text-lg font-semibold text-yellow-50">
              {avgReviewCount.toFixed(1)}
            </span>
            <RatingStars Review_Count={avgReviewCount} Star_Size={24} />
            <span className="text-richblack-300">
              ({ratingAndReviews?.length} ratings)
            </span>
          </div>

          <div className="flex flex-row items-center gap-x-2">
            <FaUsers className="text-richblack-25 " />
            <span className="text-richblack-300 ">
              {studentsEnrolled?.length || 0} Students Enrolled
            </span>
          </div>

          <div className="text-sm text-richblack-300">
            <p>
              Created by{" "}
              <span className="text-richblack-5 font-medium">
                {instructor?.firstName} {instructor?.lastName}
              </span>
            </p>
            <p className="flex flex-row items-center gap-2">
              <MdOutlineLanguage /> English
            </p>
          </div>

          <div className="bg-richblack-800 p-6 rounded-lg shadow border border-richblack-700">
            <h2 className="text-2xl font-semibold mb-4 text-richblack-5">
              What you'll learn
            </h2>
            <ul className="list-disc list-inside text-richblack-100 space-y-2">
              {whatYouWillLearn?.split("\n").map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Course Card */}
        <div className="w-[100%] ml-3 lg:w-[35%]">
          <CourseDetailsCard
            course={courseDetails}
            setConfirmationModal={setConfirmationModal}
            handleBuyCourse={handleBuyCourse}
          />
        </div>
      </div>

      {/* Course Content */}
      <div className="mt-12 bg-richblack-800 p-6 rounded-lg shadow border border-richblack-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-richblack-5">
            Course content
          </h2>
          <button
            onClick={() => setIsActive([])}
            className="text-yellow-100 text-sm underline"
          >
            Collapse all sections
          </button>
        </div>
        <p className="text-sm text-richblack-300 mb-4">
          {courseContent?.length} sections • {totalNoOfLectures} lectures •{" "}
          <span>{totalDuration}</span>
        </p>

        {/* Render Sections and Subsections */}
        {courseContent?.map((section) => (
          <div key={section._id} className="mb-4">
            <button
              onClick={() => handleActive(section._id)}
              className="text-left w-full text-richblack-100 font-semibold text-lg"
            >
              {section.sectionName}
            </button>
            {isActive.includes(section._id) && (
              <ul className="mt-2 ml-4 list-disc text-sm text-richblack-300">
                {section.subSection?.map((sub) => (
                  <li key={sub._id}>{sub.title}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Confirmation Modal */}
      {confirmationModal && <ConfirmationModal modalData={confirmationModal} />}
    </div>
  )
}

export default CourseDetails
