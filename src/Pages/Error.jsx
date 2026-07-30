import React from "react";
import HighlightText from "../components/core/HomePage/HighlightText";

const Error = () => {
  return (
    <div className="flex justify-center items-center text-4xl text-richblack-25 gap-5 h-screen w-screen">
      <div>Error -</div>
      <div>
        <HighlightText text={"404"} />
      </div>
      <div>Not Found</div>
    </div>
  );
};

export default Error;
