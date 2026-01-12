import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Yellow from "./pages/Yellow"
import Manual from "./pages/Manual"

export default function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/yellow" element={<Yellow />} />
      <Route path="/manual" element={<Manual />} />
    </Routes>
    </>
  )
}