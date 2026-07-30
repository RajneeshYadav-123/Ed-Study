import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { fetchInstructorCourses } from '../../../../services/operations/courseDetailsApi'
import { getInstructorData } from '../../../../services/operations/profileApi'
import InstructorChart from './InstructorChart'
import { Link } from 'react-router-dom'

const Instructor = () => {
  const { token } = useSelector((state) => state.auth)
  const { user } = useSelector((state) => state.profile)
  const [loading, setLoading] = useState(false)
  const [instructorData, setInstructorData] = useState([])
  const [courses, setCourses] = useState([])

  useEffect(() => {
    const getCourseDataWithStats = async () => {
      setLoading(true)
      const instructorApiData = await getInstructorData(token)
      const result = await fetchInstructorCourses(token)

      if (Array.isArray(instructorApiData) && instructorApiData.length > 0) {
        setInstructorData(instructorApiData)
      }

      if (Array.isArray(result)) {
        setCourses(result)
      }

      setLoading(false)
    }

    getCourseDataWithStats()
  }, [])

  let totalAmount = 0
  let totalStudents = 0
  if (Array.isArray(instructorData)) {
    totalAmount = instructorData.reduce(
      (acc, curr) => acc + (curr.totalAmountGenerated || 0),
      0
    )
    totalStudents = instructorData.reduce(
      (acc, curr) => acc + (curr.totalStudentsEnrolled || 0),
      0
    )
  }

  return (
    <div className="w-11/12 mx-auto space-y-8 py-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-richblack-5">Hi {user?.firstName}</h1>
        <p className="text-richblack-200">Let's start something new</p>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <div className="flex justify-center mt-10">
          <div className="spinner" />
        </div>
      ) : Array.isArray(courses) && courses.length > 0 ? (
        <>
          {/* Stats and Chart */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-2">
              {(totalAmount > 0 || totalStudents > 0) ? (
                <InstructorChart courses={instructorData} />
              ) : (
                <div className="rounded-md bg-richblack-800 p-6 shadow-md">
                  <p className="text-lg font-bold text-richblack-5">Visualize</p>
                  <p className="mt-4 text-xl font-medium text-richblack-50">
                    Not Enough Data To Visualize
                  </p>
                </div>
              )}
            </div>

            {/* Stats Card */}
            <div className="rounded-md bg-richblack-800 ml-4 lg:ml-2 p-6 shadow-md space-y-6">
              <p className="text-lg font-bold text-richblack-5">Statistics</p>
              <div className="space-y-4">
                <div>
                  <p className="text-richblack-200">Total Courses</p>
                  <p className="text-3xl font-semibold text-richblack-50">{courses.length}</p>
                </div>
                <div>
                  <p className="text-richblack-200">Total Students</p>
                  <p className="text-3xl font-semibold text-richblack-50">{totalStudents}</p>
                </div>
                <div>
                  <p className="text-richblack-200">Total Income</p>
                  <p className="text-3xl font-semibold text-richblack-50">₹ {totalAmount}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Courses List */}
          <div className="rounded-md bg-richblack-800 p-6 mt-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <p className="text-lg font-bold text-richblack-5">Your Courses</p>
              <Link to="/dashboard/my-courses">
                <p className="text-xs font-semibold text-yellow-50 hover:underline">View all</p>
              </Link>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              {courses.slice(0, 3).map((course) => (
                <div
                  key={course._id}
                  className="flex-1 rounded-md overflow-hidden bg-richblack-900 border border-richblack-700 hover:shadow-lg transition-shadow duration-300"
                >
                  <img
                    src={course.thumbnail}
                    alt={course.courseName}
                    className="h-[201px] w-full object-cover"
                  />
                  <div className="p-4">
                    <p className="text-base font-medium text-richblack-50">{course.courseName}</p>
                    <div className="mt-2 flex items-center space-x-2 text-sm text-richblack-300">
                      <p>{`${course.studentsEnrolled?.length || 0} students`}</p>
                      <span>|</span>
                      <p>₹ {course.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="mt-20 rounded-md bg-richblack-800 p-6 py-20 text-center shadow-md">
          <p className="text-2xl font-bold text-richblack-5">
            You have not created any courses yet
          </p>
          <Link to="/dashboard/add-Course">
            <p className="mt-2 text-lg font-semibold text-yellow-50 hover:underline">
              Create a Course
            </p>
          </Link>
        </div>
      )}
    </div>
  )
}

export default Instructor
