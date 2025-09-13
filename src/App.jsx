import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ChatLayout from "./components/ChatLayout.jsx";

export default function App() {
    return (
        <Router>
            <Routes>
                
                <Route path='/' element={<ChatLayout />} />
            </Routes>
        </Router>
    );
}
