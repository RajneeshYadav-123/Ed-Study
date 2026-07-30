import {combineReducers, createReducer} from "@reduxjs/toolkit" ;
import authReducer from "../Slice/AuthSlice" ;
import profileReducer from "../Slice/profileSlice" ;
import cartReducer from "../Slice/cartSlice" ;
import courseReducer from "../Slice/courseSlice" ;
import viewCourseReducer from "../Slice/viewCourseSlice"
export const rootReducer = combineReducers({
    auth : authReducer ,
    profile : profileReducer ,
    cart : cartReducer,
    course : courseReducer ,
        viewCourse: viewCourseReducer
}
)
