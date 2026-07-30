import { useSelector } from "react-redux"

import RenderCartCourses from "./RenderCartCourses"
import RenderTotalAmount from "./RenderTotalAmount"

export default function Cart() {
  const { total, totalItems } = useSelector((state) => state.cart)

  return (
    <div className="px-4 sm:px-6 md:px-8 lg:px-0">
      <h1 className="mb-6 text-2xl sm:text-3xl font-semibold text-richblack-5">Cart</h1>

      <p className="border-b border-b-richblack-400 pb-2 font-semibold text-richblack-400">
        {totalItems} Course{totalItems !== 1 && "s"} in Cart
      </p>

      {total > 0 ? (
        <div className="mt-6 flex flex-col-reverse gap-6 lg:flex-row lg:items-start lg:gap-x-10">
          {/* Left - Courses List */}
          <div className="w-full lg:w-[65%]">
            <RenderCartCourses />
          </div>

          {/* Right - Total Amount */}
          <div className="w-full lg:w-[35%]">
            <RenderTotalAmount />
          </div>
        </div>
      ) : (
        <p className="mt-14 text-center text-xl sm:text-2xl md:text-3xl text-richblack-100">
          Your cart is empty
        </p>
      )}
    </div>
  )
}
