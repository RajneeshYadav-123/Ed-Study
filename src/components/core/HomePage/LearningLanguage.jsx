import React from "react";
import HighlightText from './HighlightText'
import know_your_progress from "../../../assets/Images/Know_your_progress.png"
import plan_your_lessons from "../../../assets/Images/Plan_your_lessons.png"
import compare_with_others from "../../../assets/Images/Compare_with_others.png"
import CTAButton from "./Button" 
const LearningLanguage = () => {
    return (
        <div className="mt-[10px] lg:mt-[80px] mb-20">
            <div className="flex flex-col gap-5 items-center">

                <div className="text-4xl font-semibold text-center">
                    Your Swiss Knife for
                    <HighlightText text={" learning any language"} /> 
                </div>

              <div className="text-center mx-auto text-richblack-600 text-base mt-3 font-medium w-[70%] ">
                Using spin making learning multiple languages easy. with 20+ languages realistic voice-over, progress tracking, custom schedule and more.
              </div>
<div className="flex flex-col lg:flex-row items-center justify-center mt-5">
  <img
    src={know_your_progress}
    className="object-contain -mb-10 lg:mb-0 lg:-mr-32 hover:scale-110 transition-all duration-200"
    alt="Know your progress"
  />
  <img
    src={compare_with_others}
    className="object-contain -mb-10 lg:mb-0 hover:scale-110 transition-all duration-200 z-10"
    alt="Compare with others"
  />
  <img
    src={plan_your_lessons}
    className="object-contain -mt-12 lg:mt-0 lg:-ml-36 hover:scale-110 transition-all duration-200"
    alt="Plan your lessons"
  />
</div>


              <div className="w-fit ">
                <CTAButton active={true} linkto={"/about"} >
                    <div>
                        Learn More
                    </div>
                </CTAButton>
              </div>

            </div>
        </div>
    )
}

export default LearningLanguage 