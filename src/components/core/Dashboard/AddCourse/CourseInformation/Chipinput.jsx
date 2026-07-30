import { useEffect, useState } from "react"
import { MdClose } from "react-icons/md"
import { useSelector } from "react-redux"

export default function ChipInput({
  label,
  name,
  placeholder,
  register,
  errors,
  setValue,
  getValues,
}) {
  const { editCourse, course } = useSelector((state) => state.course)
  const [chips, setChips] = useState([])

  useEffect(() => {
    if (editCourse) {
      setChips(course?.tag || [])
    }
    register(name, { required: true, validate: (value) => value.length > 0 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    setValue(name, chips)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chips])

  const handleKeyDown = (event) => {
    const inputValue = event.target.value.trim()

    // Add chip on Enter or Comma
    if ((event.key === "Enter" || event.key === ",") && inputValue) {
      event.preventDefault()

      const chipValue = inputValue.replace(/,$/, "")

      // Avoid duplicates (case-insensitive)
      const exists = chips.some(
        (chip) => chip.toLowerCase() === chipValue.toLowerCase()
      )
      if (!exists) {
        setChips((prev) => [...prev, chipValue])
      }

      event.target.value = ""
    }

    // Remove last chip on Backspace if input is empty
    else if (event.key === "Backspace" && !event.target.value) {
      setChips((prev) => prev.slice(0, -1))
    }
  }

  const handleDeleteChip = (index) => {
    setChips((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm text-richblack-5" htmlFor={name}>
        {label} <sup className="text-pink-200">*</sup>
      </label>

      <div className="flex w-full flex-wrap gap-2">
        {chips.map((chip, index) => (
          <div
            key={index}
            className="flex items-center rounded-full bg-yellow-400 px-3 py-1 text-sm text-richblack-900"
          >
            {chip}
            <button
              type="button"
              onClick={() => handleDeleteChip(index)}
              className="ml-2 focus:outline-none"
            >
              <MdClose className="text-richblack-900 text-base" />
            </button>
          </div>
        ))}

        <input
          id={name}
          name={name}
          type="text"
          placeholder={placeholder}
          onKeyDown={handleKeyDown}
          style={{
            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
          }}
          className="min-w-[150px] flex-1 rounded-[0.5rem] bg-richblack-700 p-[12px] text-richblack-5 focus:outline-none"
        />
      </div>

      {errors[name] && (
        <span className="ml-2 text-xs tracking-wide text-pink-200">
          {label} is required
        </span>
      )}
    </div>
  )
}
