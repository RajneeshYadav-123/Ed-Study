import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import HighlightText from '../components/core/HomePage/HighlightText'
import CTAButton from '../components/core/HomePage/Button'
import Banner from '../assets/Images/banner.mp4'
import CodeBlocks from "../components/core/HomePage/CodeBlocks"
import TimelineSection from "../components/core/HomePage/TimelineSection"
import LearningLanguage from "../components/core/HomePage/LearningLanguage"
import InstructorSection from '../components/core/HomePage/InstructorSection'
import Footer from '../components/common/Footer'
import ExploreMore from '../components/core/HomePage/ExploreMore'
import ReviewSlider from '../components/common/ReviewSlider'

const Home = () => {
  return (
    <div className="w-full overflow-x-hidden">
      {/* HERO SECTION */}
      <div className='relative w-full flex flex-col items-center justify-between mt-10 text-white px-4 sm:px-6 md:px-10 lg:px-20'>

        <Link to={"/dashboard/instructor"}>
          <div className='group mt-16 p-1 rounded-full bg-richblack-800 font-bold text-richblack-200 transition-all duration-200 hover:scale-95'>
            <div className='flex flex-row items-center gap-2 rounded-full px-10 py-[5px] transition-all duration-200 group-hover:bg-richblack-900'>
              <p>Become an Instructor</p>
              <FaArrowRight />
            </div>
          </div>
        </Link>

        <div className='text-center text-4xl sm:text-5xl font-semibold mt-7 w-full'>
          Empower Your Future with
          <HighlightText text={" Coding Skills"} />
        </div>

        <div className='text-center text-lg font-bold text-richblack-300 mt-4 w-full max-w-[800px]'>
          With our online coding courses, you can learn at your own pace, free anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from professional Instructors
        </div>

        <div className='flex flex-col sm:flex-row gap-7 mt-8 items-center justify-center'>
          <CTAButton active={true} linkto={"/about"}>Learn More</CTAButton>
          <CTAButton active={false} linkto={"/contact"}>Book a Demo</CTAButton>
        </div>

        <div className="w-[90%] lg:w-[80%] mt-16 mx-8 my-7 shadow-[10px_-5px_50px_-5px] shadow-blue-200">
          <video className="shadow-[20px_20px_rgba(255,255,255)]" muted loop autoPlay src={Banner}></video>
        </div>

        {/* Section A */}
        <CodeBlocks
          position="flex-col lg:flex-row"
          heading={
            <div className='text-4xl font-semibold w-full text-center lg:text-left sm:text-center'>
              Unlock Your
              <HighlightText text={" coding potential "} />
              with our online courses
            </div>
          }
          subheading={
            <div className='text-center lg:text-left'>
              Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you.
            </div>
          }
          ctabtn1={{ btnText: "Try it Yourself", linkto: "/catalog/webDev", active: true }}
          ctabtn2={{ btnText: "Learn More", linkto: "/dashboard/enrolled-courses", active: false }}
          codeblock={`<!DOCTYPE html>\n<html>\n<head><title>Example</title><link rel="stylesheet" href="styles.css">\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav><a href="one/">One</a><a href="two/">Two</a><a href="three/">Three</a></nav>`}
          codeColor={"text-yellow-25"}
        />

        {/* Section B */}
        <CodeBlocks
          position="flex-col lg:flex-row-reverse"
          heading={
            <div className='text-4xl font-semibold text-center lg:text-left'>
              Start
              <HighlightText text={" coding in seconds "} />
            </div>
          }
          subheading={
            <div className='text-center lg:text-left'>
              Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson.
            </div>
          }
          ctabtn1={{ btnText: "Continue Lesson", linkto: "/dashboard/enrolled-courses", active: true }}
          ctabtn2={{ btnText: "Dashboard", linkto: "/dashboard/my-profile", active: false }}
          codeblock={`import React from "react";\nimport CTAButton from "./Button";\nimport TypeAnimation from "react-type";\nimport { FaArrowRight } from "react-icons/fa";\n\nconst Home = () => {\n  return (\n    <div>Home</div>\n  )\n}\nexport default Home;`}
          codeColor={"text-yellow-25"}
        />

        <ExploreMore />
      </div>
      
{/* Gradient Transition between Section 1 and Section 2 */}
<div className="h-12 w-full bg-gradient-to-b from-[#000814] to-[#f1f2f4]"></div>

      {/* SECTION 2 */}
      <div className="relative bg-pure-greys-5 text-richblack-700 pt-[150px]  z-0">
        <div className='homepage_bg h-[150px] -mt-32'>
          <div className='w-full max-w-maxContent flex flex-col items-center gap-5 mx-auto px-4'>
            <div className='h-[30px]'></div>
            <div className='flex flex-row gap-7 text-white'>
              <CTAButton active={true} linkto={"/catalog/android"}>
                <div className='flex items-center gap-3'>
                  Explore Full Catalog
                  <FaArrowRight />
                </div>
              </CTAButton>
              <CTAButton active={false} linkto={"/about"}>
                <div className='flex items-center gap-3'>About Us</div>
              </CTAButton>
            </div>
          </div>
        </div>

        <div className='mx-auto w-full max-w-maxContent flex flex-col items-center justify-center gap-7 px-4 -mt-4'>
          <div className='flex flex-col lg:flex-row gap-5 mb-10 mt-[60px]'>
            <div className='font-semibold text-4xl w-full lg:w-[45%] text-center lg:text-left'>
              Get the Skills you need for a
              <HighlightText text={" Job that is in demand"} />
            </div>
            <div className='flex flex-col gap-10 w-full lg:w-[40%] items-center lg:items-start'>
              <div className='text-base text-center lg:text-left'>
                The modern EduNova is the dictates its own terms. Today, to be a competitive specialist requires more than professional skills.
              </div>
              <CTAButton active={true} linkto={"/dashboard/enrolled-courses"}>
                <div>See More</div>
              </CTAButton>
            </div>
          </div>

          <TimelineSection />
          <LearningLanguage />
        </div>
      </div>

      {/* SECTION 3 */}
      <div className='w-full mx-auto flex flex-col max-w-maxContent items-center justify-between gap-8 bg-richblack-900 text-white px-4'>
        <InstructorSection />
        <h2 className='text-center text-4xl font-semibold mt-10'>
          Review from other Learners
        </h2>
        <div className='flex flex-col justify-between'>
          <ReviewSlider />
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  )
}

export default Home
