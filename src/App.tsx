import './App.css'
import Layout from "@/components/layout.tsx";
import Home from "./pages/Home";
import Users from "./pages/Users.tsx";
import NotFound from "./pages/NotFound";
import {Routes,Route} from "react-router-dom";
import Dashboard from "@/pages/Dashboard.tsx";
import Login from "@/pages/Login.tsx";
import Posts from "@/pages/Posts.tsx";

function App() {

  return (
    <>
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/users" element={<Users />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/posts" element={<Posts />} />
                <Route path="*" element={<NotFound />} />
            </Route>

            {/* صفحات بدون Layout */}
            <Route path="/login" element={<Login />} />
        </Routes>
    </>
  )
}

export default App
