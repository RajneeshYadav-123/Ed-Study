


import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import {toast} from "react-hot-toast"
import { editCourseDetails } from "../../../../../services/operations/courseDetailsApi"
import { resetCourseState, setStep } from "../../../../../Slice/courseSlice"
import { COURSE_STATUS } from "../../../../../utils/constants"
import IconBtn from "../../../../common/Iconbtn"

export default function PublishCourse() {
  const { register, handleSubmit, setValue, getValues } = useForm()

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { token } = useSelector((state) => state.auth)
  const { course } = useSelector((state) => state.course)
  const [loading, setLoading] = useState(false)

 
    useEffect(() => {
  setValue("public", course?.status === COURSE_STATUS.PUBLISHED)
}, [course, setValue])
    


  const goBack = () => {
    dispatch(setStep(2))
  }

  const goToCourses = () => {
    dispatch(resetCourseState())
    navigate("/dashboard/my-courses")
  }
const handleCoursePublish = async () => {
  const isPublic = getValues("public")

  // 🚫 Prevent publishing if course is incomplete (e.g., missing title, content, sections etc.)
  const isCourseIncomplete =
    !course?.courseName ||
    !course?.courseDescription ||
    !course?.price ||
    !course?.tag?.length ||
    !course?.thumbnail ||
    !course?.category ||
    !course?.instructions?.length ||
    !course?.status

  if (isPublic && isCourseIncomplete) {
    toast.error("Please complete all course details before publishing.")
    return
  }

  if (
    (course?.status === COURSE_STATUS.PUBLISHED && isPublic === true) ||
    (course?.status === COURSE_STATUS.DRAFT && isPublic === false)
  ) {
    goToCourses()
    return
  }

  const formData = new FormData()
  formData.append("courseId", course._id)
  formData.append(
    "status",
    isPublic ? COURSE_STATUS.PUBLISHED : COURSE_STATUS.DRAFT
  )

  setLoading(true)
  const result = await editCourseDetails(formData, token)
  setLoading(false)

  if (result) {
    goToCourses()
  }
}


  const onSubmit = (data) => {
    // console.log(data)
    handleCoursePublish()
  }

  return (
    <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
      <p className="text-2xl font-semibold text-richblack-5">
        Publish Settings
      </p>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Checkbox */}
        <div className="my-6 mb-8">
          <label htmlFor="public" className="inline-flex items-center text-lg">
            <input
              type="checkbox"
              id="public"
              {...register("public")}
              className="border-gray-300 h-4 w-4 rounded-md bg-richblack-500 text-richblack-400 focus:ring-2 focus:ring-richblack-5"
            />
            <span className="ml-2 text-richblack-400">
              Make this course as public
            </span>
          </label>
        </div>

        {/* Next Prev Button */}
        <div className="ml-auto flex max-w-max items-center gap-x-4">
          <button
            disabled={loading}
            type="button"
            onClick={goBack}
            className="flex cursor-pointer items-center gap-x-2 rounded-md bg-richblack-300 py-[8px] px-[20px] font-semibold text-richblack-900"
          >
            Back
          </button>
          <IconBtn disabled={loading} text="Save Changes" />
        </div>
      </form>
    </div>
  )
}