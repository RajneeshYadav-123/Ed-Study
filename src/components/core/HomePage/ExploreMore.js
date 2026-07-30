import React, { useState } from "react";
import { HomePageExplore } from "../../../data/homepage-explore";
import HighlightText from "./HighlightText";
import CourseCard from "./CourseCard";

const tabName = ["Free", "New to coding", "Skills paths", "Most popular", "Career paths"];

const ExploreMore = () => {
  const [currentTab, setCurrentTab] = useState(tabName[0]);
  const [course, setCourse] = useState(HomePageExplore[0].courses);
  const [currentCard, setCurrentCard] = useState(HomePageExplore[0].courses[0].heading);

  const setMyCard = (value) => {
    setCurrentTab(value);
    const result = HomePageExplore.filter((course) => course.tag === value);
    setCourse(result[0].courses);
    setCurrentCard(result[0].courses[0].heading);
  };

  return (
    <div className="relative w-11/12 mx-auto mt-16">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-semibold text-center">
        Unlock the <HighlightText text={"Power of Code"} />
      </h2>

      {/* Subheading */}
      <p className="text-center text-richblack-300 text-sm sm:text-base mt-3 max-w-xl mx-auto">
        Learn to Build Anything You Can Imagine
      </p>

      {/* Tab Buttons - Wrapping, No Scroll */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6">
        {tabName.map((element, index) => (
          <button
            key={index}
            onClick={() => setMyCard(element)}
    className={`relative text-sm sm:text-base px-4 sm:px-6 py-2 rounded-full border transition-all duration-200
              ${currentTab === element
                ? "bg-richblack-900 text-richblack-5 font-semibold border-richblack-700 shadow-md shadow-yellow-200"
                : "text-richblack-200 border-richblack-600 hover:bg-richblack-800 hover:text-white"}
            `}
          >
            {element}
          </button>
        ))}
      </div>

      {/* Course Cards */}
      <div className="mt-12">
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {course.map((element, index) => (
            <CourseCard
              key={index}
              cardData={element}
              currentCard={currentCard}
              setCurrentCard={setCurrentCard}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExploreMore;
