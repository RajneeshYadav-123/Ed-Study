import React from "react"

import Footer from "../components/common/Footer"
import ContactDetails from "../components/core/ContactUs/ContactDetails"
import ContactForm from "../components/common/ContactForm"
import ReviewSlider from "../components/common/ReviewSlider"

const Contact = () => {
  return (
    <div>
      <div className="mx-auto mt-20 flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-white lg:flex-row">
        {/* Contact Details */}
        <div className="lg:w-[40%]">
          <ContactDetails />
        </div>

        {/* Contact Form */}
        <div className="lg:w-[60%]">
        <div className="ml-7 py-2">
            <h1 className="text-4xl font-semibold w-[80%]">Got a Idea? We’ve got the skills. Let’s team up</h1>
            <p className="text-richblack-300">Tall us more about yourself and what you’re got in mind.</p>
        </div>
        <div className="-mt-[8%]">
            <ContactForm />
        </div>
          
        </div>
      </div>
      <div className="relative mx-auto my-20 -mt-12 lg:mt-10 flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-8 bg-richblack-900 text-white">
        {/* Reviws from Other Learner */}
        <h1 className="text-center text-4xl font-semibold mt-8">
          Reviews from other learners
       
        </h1>
          <div className='flex flex-col justify-between'>
                    <ReviewSlider/>
                    </div>
        
        
      </div>
      <Footer />
    </div>
  )
}
export default Contact