import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import CourseList from "./component/CourseList";
import DetailCourse from "./component/CourseDetail";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/course" replace />} />
                <Route path="/course" element={<CourseList />} />
                <Route path="/detail/:id" element={< DetailCourse />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;