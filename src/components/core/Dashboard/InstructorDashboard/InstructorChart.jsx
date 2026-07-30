import React, { useState } from "react";
import { Chart, registerables } from "chart.js";
import { Pie } from "react-chartjs-2";

Chart.register(...registerables);

const InstructorChart = ({ courses }) => {
  const [currChart, setCurrChart] = useState("students");

  const getRandomColors = (numColors) => {
    const colors = [];
    for (let i = 0; i < numColors; i++) {
      const color = `rgb(${Math.floor(Math.random() * 256)}, 
        ${Math.floor(Math.random() * 256)}, 
        ${Math.floor(Math.random() * 256)})`;
      colors.push(color);
    }
    return colors;
  };

  const chartDataForStudents = {
    labels: courses.map((course) => course.courseName),
    datasets: [
      {
        data: courses.map((course) => course.totalStudentsEnrolled),
        backgroundColor: getRandomColors(courses.length),
        borderColor: "#1a1a1a",
        borderWidth: 2,
        hoverOffset: 15,
      },
    ],
  };

  const chartDataForIncome = {
    labels: courses.map((course) => course.courseName),
    datasets: [
      {
        data: courses.map((course) => course.totalAmountGenerated),
        backgroundColor: getRandomColors(courses.length),
        borderColor: "#1a1a1a",
        borderWidth: 2,
        hoverOffset: 15,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#f0f0f0",
          font: {
            size: 14,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.label}: ${context.formattedValue}`,
        },
        backgroundColor: "#111",
        titleColor: "#fff",
        bodyColor: "#ddd",
        padding: 10,
      },
    },
    animation: {
      animateRotate: true,
      duration: 1000,
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="flex flex-1 flex-col gap-y-6 rounded-xl bg-richblack-800 p-6 shadow-lg">
      <p className="text-xl font-bold text-richblack-5">Visualize Course Stats</p>

      <div className="flex space-x-4">
        <button
          onClick={() => setCurrChart("students")}
          className={`rounded-full px-4 py-2 font-semibold transition-all duration-200 shadow-md ${
            currChart === "students"
              ? "bg-yellow-400 text-black"
              : "bg-richblack-700 text-yellow-100 hover:bg-yellow-500 hover:text-black"
          }`}
        >
          Students
        </button>
        <button
          onClick={() => setCurrChart("income")}
          className={`rounded-full px-4 py-2 font-semibold transition-all duration-200 shadow-md ${
            currChart === "income"
              ? "bg-yellow-400 text-black"
              : "bg-richblack-700 text-yellow-100 hover:bg-yellow-500 hover:text-black"
          }`}
        >
          Income
        </button>
      </div>

      <div className="relative h-[300px] w-full sm:h-[400px]">
        <Pie
          data={
            currChart === "students" ? chartDataForStudents : chartDataForIncome
          }
          options={options}
        />
      </div>
    </div>
  );
};

export default InstructorChart;
