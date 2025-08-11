import React from 'react'
import { Routes, Route } from 'react-router-dom' 
import Navbar from './components/Navbar';
// import Footer from './components/Footer'


// pages
import Home from './pages/Home';
import About from './pages/AboutSecton/About'
import Academics from './pages/Academics/Academics'
import Profile from './pages/Auth/Profile'
import Login from './pages/Auth/Login'
import Signup from './pages/Auth/Signup'
import News from './pages/News/News'
import Student from './pages/Student/Student'
import Contact from './pages/Contact'

export default function App() {
  return (
    <>




    {/* <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div> */}
     <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/news" element={<News />} />
          <Route path="/student" element={<Student />} />
          <Route path="/contact" element={<Contact />} />
      </Routes>
{/* <Footer /> */}
</div>
  
    </>
  )};
 

// import { Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import About from './pages/About';
// import Academics from './pages/Academics';
// import News from './pages/News';
// import Contact from './pages/Contact';

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/academics" element={<Academics />} />
//         <Route path="/news" element={<News />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </>
//   );
// }

// export default App;





// import { Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import About from './pages/About';
// import Academics from './pages/Academics';
// import News from './pages/News';
// import Contact from './pages/Contact';

// function App() {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
//       <main className="container mx-auto px-4 py-8">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/academics" element={<Academics />} />
//           <Route path="/news" element={<News />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

//export default App;

// import { Routes, Route } from 'react-router-dom'
// import Navbar from './components/Navbar'
// import Home from './pages/Home'
// import About from './pages/AboutSecton/About'
// import Academics from './pages/Academics/Academics'
// import News from './pages/News/News'
// import Contact from './pages/Contact'

// function App() {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
//       <main className="container mx-auto px-4 py-8">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/academics" element={<Academics />} />
//           <Route path="/news" element={<News />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </main>
//     </div>
//   )
// }

// export default App
