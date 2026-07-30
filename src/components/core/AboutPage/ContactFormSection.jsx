import React from 'react'
import ContactUsForm from "../../common/ContactForm"
import HighlightText from '../HomePage/HighlightText'
const ContactFormSection = () => {
  return (
    <div className='mx-auto -mb-[22px]'>
    <div className='text-4xl font-semibold text-center'>
    <HighlightText text={"Get in Touch"} />
    </div>
  
        <p className="text-center text-richblack-300 mt-3">
            We'd love to here for you , Please fill out this form.
        </p>
        <div className="mx-auto">
            <ContactUsForm/>
        </div>

    </div>
  )
}

export default ContactFormSection