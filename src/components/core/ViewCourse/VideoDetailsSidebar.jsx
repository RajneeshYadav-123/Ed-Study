import { useEffect, useState, useRef } from "react"
import { BsChevronDown } from "react-icons/bs"
import { IoIosArrowBack } from "react-icons/io"
import { useSelector } from "react-redux"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import IconBtn from "../../common/Iconbtn"

export default function VideoDetailsSidebar({
  setReviewModal,
  showSidebar,
  setShowSidebar,
}) {
  const sidebarRef = useRef(null)
  const [activeStatus, setActiveStatus] = useState("")
  const [videoBarActive, setVideoBarActive] = useState("")
  const navigate = useNavigate()
  const location = useLocation()
  const { sectionId, subSectionId } = useParams()

  const {
    courseSectionData = [],
    courseEntireData = {},
    totalNoOfLectures = 0,
    completedLectures = [],
  } = useSelector((state) => state.viewCourse || {})

  // Detect outside click to close sidebar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        showSidebar &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setShowSidebar(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showSidebar])

  useEffect(() => {
    if (!courseSectionData.length) return

    const sectionIndex = courseSectionData.findIndex(
      (data) => data._id === sectionId
    )

    const subSectionIndex =
      courseSectionData?.[sectionIndex]?.subSection.findIndex(
        (data) => data._id === subSectionId
      )

    const activeSubSectionId =
      courseSectionData?.[sectionIndex]?.subSection?.[subSectionIndex]?._id

    setActiveStatus(courseSectionData?.[sectionIndex]?._id)
    setVideoBarActive(activeSubSectionId)
  }, [courseSectionData, sectionId, subSectionId, location.pathname])

  if (!courseSectionData.length) {
    return <div className="text-white p-4">Loading Course Sidebar...</div>
  }

  return (
    <div
      ref={sidebarRef}
      className={`z-30 fixed lg:static top-0 left-0 h-[calc(100vh-3.5rem)] w-[80%] max-w-[320px] transform bg-richblack-800 border-r border-richblack-700 transition-transform duration-300 ease-in-out
      ${showSidebar ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
    >
      <div className="mx-5 flex flex-col gap-y-4 border-b border-richblack-600 py-5 text-lg font-bold text-richblack-25">
        <div className="flex items-center justify-between">
          {/* Back Button navigates to enrolled courses */}
          <button
            onClick={() => navigate("/dashboard/enrolled-courses")}
            className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-richblack-100 p-1 text-richblack-700 hover:scale-90"
            title="Back to Enrolled Courses"
          >
            <IoIosArrowBack size={24} />
          </button>

          <IconBtn
            text="Add Review"
            customClasses="ml-auto"
            onclick={() => setReviewModal(true)}
          />
        </div>

        <div>
          <p>{courseEntireData?.courseName}</p>
          <p className="text-sm font-semibold text-richblack-500">
            {completedLectures?.length} / {totalNoOfLectures}
          </p>
        </div>
      </div>

      <div className="overflow-y-auto h-full">
        {courseSectionData.map((course) => (
          <div
            key={course._id}
            className="mt-2 text-sm text-richblack-5 cursor-pointer"
          >
            <div
              className="flex justify-between bg-richblack-600 px-5 py-4"
              onClick={() => setActiveStatus(course?._id)}
            >
              <div className="w-[70%] font-semibold">{course?.sectionName}</div>
              <span
                className={`${
                  activeStatus === course?._id ? "rotate-0" : "rotate-180"
                } transition-all duration-500`}
              >
                <BsChevronDown />
              </span>
            </div>

            {activeStatus === course?._id && (
              <div className="transition-all duration-500 ease-in-out">
                {course.subSection.map((topic) => (
                  <div
                    key={topic._id}
                    className={`flex gap-3 px-5 py-2 ${
                      videoBarActive === topic._id
                        ? "bg-yellow-200 font-semibold text-richblack-800"
                        : "hover:bg-richblack-900"
                    }`}
                    onClick={(e) => {
                      e.stopPropagation()
                      setVideoBarActive(topic._id)
                      setShowSidebar(false)
                      navigate(
                        `/view-course/${courseEntireData._id}/section/${course._id}/sub-section/${topic._id}`
                      )
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={completedLectures.includes(topic?._id)}
                      onChange={() => {}}
                    />
                    {topic.title}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
