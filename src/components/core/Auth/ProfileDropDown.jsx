import { useRef, useState } from "react"
import { AiOutlineCaretDown } from "react-icons/ai"
import { VscDashboard, VscSignOut } from "react-icons/vsc"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"

import useOnClickOutside from "../../../Hooks/useOnClickOutside"
import { logout } from "../../../services/operations/authApi"

export default function ProfileDropdown() {
  const { user } = useSelector((state) => state.profile)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useOnClickOutside(ref, () => setOpen(false))

  if (!user) return null

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-x-2 focus:outline-none"
      >
        <img
          src={user?.image}
          alt={`profile-${user?.firstName}`}
          className="aspect-square w-[32px] rounded-full object-cover ring-1 ring-richblack-700"
        />
        <AiOutlineCaretDown className="text-sm text-richblack-100 transition-transform duration-200" />
      </button>

      {open && (
        <div
          className="absolute top-[115%] right-0 z-[1000] w-[180px] rounded-md border border-richblack-700 bg-richblack-800 text-sm shadow-xl transition-all duration-200 animate-fadeIn"
        >
          <Link
            to="/dashboard/my-profile"
            onClick={() => setOpen(false)}
            className="flex items-center gap-x-2 px-4 py-3 text-richblack-100 hover:bg-richblack-700 hover:text-richblack-25 transition-colors"
          >
            <VscDashboard className="text-lg" />
            Dashboard
          </Link>
          <button
            onClick={() => {
              dispatch(logout(navigate))
              setOpen(false)
            }}
            className="flex w-full items-center gap-x-2 px-4 py-3 text-left text-richblack-100 hover:bg-richblack-700 hover:text-richblack-25 transition-colors"
          >
            <VscSignOut className="text-lg" />
            Logout
          </button>
        </div>
      )}
    </div>
  )
}
