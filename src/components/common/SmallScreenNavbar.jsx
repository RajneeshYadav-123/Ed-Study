import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { BsChevronDown } from "react-icons/bs"
import { NavbarLinks } from "../../data/navbar-links"

export default function SmallScreenNavbar({ closeSlider, subLinks = [], loading }) {
  const location = useLocation()
  const sidebarRef = useRef(null)
  const [showCategories, setShowCategories] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        closeSlider()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [closeSlider])

  const toggleCategoryDropdown = () => {
    setShowCategories((prev) => !prev)
  }

  return (
    <div className="fixed inset-0 z-40 bg-black bg-opacity-40">
      <div
        ref={sidebarRef}
        className="absolute top-0 left-0 h-full w-[75%] max-w-[320px] bg-richblack-900 p-6 shadow-2xl flex flex-col gap-4"
      >
        {NavbarLinks.filter(link =>
          ["Home", "Catalog", "About Us", "Contact Us"].includes(link.title)
        ).map((link, index) =>
          link.title === "Catalog" ? (
            <div key={index}>
              <button
                onClick={toggleCategoryDropdown}
                className="flex w-full items-center justify-between rounded-md px-4 py-2 text-[1rem] font-medium text-richblack-100 hover:border hover:border-richblack-600 hover:bg-richblack-800"
              >
                Catalog <BsChevronDown />
              </button>

              {showCategories && (
                <div className="mt-1 rounded-md border border-richblack-100 bg-richblack-5 text-richblack-900 shadow-lg">
                  {loading ? (
                    <p className="p-4 text-center text-sm font-medium">Loading...</p>
                  ) : subLinks.length > 0 ? (
                    subLinks.map((subLink, i) => (
                      <Link
                        key={i}
                        to={`/catalog/${subLink.name.split(" ").join("-").toLowerCase()}`}
                        onClick={closeSlider}
                        className="block px-4 py-2 text-sm hover:bg-richblack-100 transition"
                      >
                        {subLink.name}
                      </Link>
                    ))
                  ) : (
                    <p className="p-4 text-center text-sm">No Courses Found</p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={index}
              to={link.path}
              onClick={closeSlider}
              className={`rounded-md px-4 py-2 text-[1rem] font-medium transition-all duration-200 ${
                location.pathname === link.path
                  ? "border border-yellow-100 bg-richblack-800 text-yellow-100 shadow-md scale-[1.02]"
                  : "text-richblack-100 hover:border hover:border-richblack-600 hover:bg-richblack-800"
              }`}
            >
              {link.title}
            </Link>
          )
        )}
      </div>
    </div>
  )
}
