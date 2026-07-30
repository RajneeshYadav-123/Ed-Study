import { useEffect, useRef, useState } from "react"
import { Outlet, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import CourseReviewModal from "../components/core/ViewCourse/CourseReviewModal"
import VideoDetailsSidebar from "../components/core/ViewCourse/VideoDetailsSidebar"
import { fetchCourseDetails } from "../services/operations/courseDetailsApi"
import {
  setCompletedLectures,
  setCourseSectionData,
  setEntireCourseData,
  setTotalNoOfLectures,
} from "../Slice/viewCourseSlice"

export default function ViewCourse() {
  const { courseId } = useParams()
  const { token } = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  const [reviewModal, setReviewModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [courseData, setCourseData] = useState(null)
  const [showSidebar, setShowSidebar] = useState(false)

  const sidebarRef = useRef(null)

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        const response = await fetchCourseDetails(courseId, token)
        const { courseDetails, completedVideos } = response || {}

        if (courseDetails) {
          dispatch(setCourseSectionData(courseDetails.courseContent))
          dispatch(setEntireCourseData(courseDetails))
          dispatch(setCompletedLectures(completedVideos || []))

          let totalLectures = 0
          courseDetails.courseContent?.forEach((section) => {
            totalLectures += section.subSection?.length || 0
          })
          dispatch(setTotalNoOfLectures(totalLectures))
          setCourseData(response)
        }
      } catch (error) {
        console.error("❌ Error fetching course details:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCourseData()
  }, [courseId, token, dispatch])

  // ✅ Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        showSidebar &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target)
      ) {
        setShowSidebar(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [showSidebar])

  if (loading) {
    return (
      <div className="text-center text-xl font-semibold p-8 text-richblack-200">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <>
      {/* ✅ Hamburger (hidden if sidebar is open) */}
  {!showSidebar && (
  <button
    className="lg:hidden fixed top-4 left-4 z-40 flex items-center justify-center h-10 w-10 rounded-md bg-richblack-800 text-white border border-richblack-700 shadow-md"
    onClick={() => setShowSidebar(true)}
  >
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  </button>
)}

<div className="relative flex min-h-screen">
  <VideoDetailsSidebar
    setReviewModal={setReviewModal}
    showSidebar={showSidebar}
    setShowSidebar={setShowSidebar}
    sidebarRef={sidebarRef}
  />

  <div className="h-screen flex-1 overflow-auto">
    <div className="mx-6 mt-20 lg:mt-4"> {/* Optional: keep mt-6 for spacing */}
      <Outlet />
    </div>
  </div>
</div>


      {reviewModal && <CourseReviewModal setReviewModal={setReviewModal} />}
    </>
  )
}
