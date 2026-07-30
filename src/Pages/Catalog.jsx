import React, { useEffect, useState } from 'react'
import Footer from '../components/common/Footer'
import { useParams } from 'react-router-dom'
import { apiConnector } from '../services/apiConnector';
import { categories } from '../services/apis';
import { getCatalogPageData } from '../services/operations/pageAndComponentData';
 import Course_Card from '../components/core/Catalog/Course_Card';
 import CourseSlider from '../components/core/Catalog/CourseSlider';
import { useSelector } from "react-redux"
import Error from "./Error"

const Catalog = () => {

    const { loading } = useSelector((state) => state.profile)
  const { catalogName } = useParams()
  const [active, setActive] = useState(1)
    const [catalogPageData, setCatalogPageData] = useState(null);
    const [categoryId, setCategoryId] = useState("");


useEffect(() => {
  const getCategories = async () => {
    try {
      const res = await apiConnector("GET", categories.CATEGORIES_API);
      console.log("Full response:", res.data.allCategory);
      console.log("URL catalogName param:", catalogName);

      const matched = res.data.allCategory.find(
        (ct) =>
          ct.name.toLowerCase().replace(/\s+/g, "-") === catalogName.toLowerCase()
      );
      console.log("Matched category:", matched);

      const category_id = matched?._id;
      setCategoryId(category_id);
    } catch (err) {
      console.log("Error fetching categories", err);
    }
  };

  getCategories();
}, [catalogName]);


    useEffect(() => {
        const getCategoryDetails = async() => {
            try{
                 console.log("Fetching catalog data for categoryId:", categoryId)
                const res = await getCatalogPageData(categoryId);
                console.log("PRinting res: ", res);
                setCatalogPageData(res);
            }
            catch(error) {
                console.log(error)
            }
        }
        if(categoryId) {
            getCategoryDetails();
        }
        
    },[categoryId]);


    if (loading || !catalogPageData) {
        return (
          <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
            <div className="spinner"></div>
          </div>
        )
      }
      if (!loading && !catalogPageData.success) {
        return <Error />
      }
//     console.log("Most selling courses:", catalogPageData?.data?.mostSellingCourses);
// console.log("Section 1 Courses:", catalogPageData?.data?.selectedCategoryCourses);
// console.log("Section 2 Courses:", catalogPageData?.data?.differentCategoryCourses?.[0]?.courses);
console.log("currentpage" , catalogPageData?.data?.selectedCategory?.courseName)
console.log("aman",catalogPageData?.data?.selectedCategoryCourses?.[0]?.category?.name)
      return (
        <>
       {/* Hero Section */}
<div className="box-content bg-richblack-800 px-4">
  <div className="mx-auto flex min-h-[260px] max-w-maxContentTab flex-col justify-center gap-4 lg:max-w-maxContent">
    <p className="text-sm text-richblack-300">
      {`Home / Catalog / `}
      <span className="text-yellow-25">
        {
         catalogPageData?.data?.selectedCategoryCourses?.[0]?.category?.name
          || "Unknown"
        }
      </span>
    </p>
    <p className="text-3xl text-richblack-5">
      {
        catalogPageData?.data?.selectedCategoryCourses?.[0]?.category?.name
        || "Category"
      }
    </p>
    <p className="max-w-[870px] text-richblack-200">
      {
        catalogPageData?.data?.selectedCategoryCourses?.[0]?.category?.description
        || "No description available"
      }
    </p>
  </div>
</div>
    
          {/* Section 1 */}
          <div className=" mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent">
            <div className="section_heading">Courses to get you started</div>
            <div className="my-4 flex border-b border-b-richblack-600 text-sm">
              <p
                className={`px-4 py-2 ${
                  active === 1
                    ? "border-b border-b-yellow-25 text-yellow-25"
                    : "text-richblack-50"
                } cursor-pointer`}
                onClick={() => setActive(1)}
              >
                Most Populer
              </p>
              <p
                className={`px-4 py-2 ${
                  active === 2
                    ? "border-b border-b-yellow-25 text-yellow-25"
                    : "text-richblack-50"
                } cursor-pointer`}
                onClick={() => setActive(2)}
              >
                New
              </p>
            </div>
            <div>
              <CourseSlider
                Courses={catalogPageData?.data?.selectedCategoryCourses}
              />
            </div>
          </div>
          {/* Section 2 */}
{catalogPageData?.data?.differentCategoryCourses?.map((category, index) => (
  <div
    key={index}
    className="mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent"
  >
    <div className="section_heading">
      Top courses in {category?.name}
    </div>
    <div className="py-8">
      <CourseSlider Courses={category?.courses} />
    </div>
  </div>
))}
    
          {/* Section 3 */}
<div className="mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent">
  <div className="section_heading">Frequently Bought</div>
  <div className="py-8">
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 w-full  px-4 mx-auto">
      {catalogPageData?.data?.mostSellingCourses
        ?.slice(0, 5)
        .map((course, i) => (
          <Course_Card course={course} key={i} Height={"h-[220px]"} />
        ))}
    </div>
  </div>
</div>


    
          <Footer />
        </>
      )
    }
    
    export default Catalog