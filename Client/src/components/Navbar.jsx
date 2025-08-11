// import { useState } from 'react'
// import { NavLink, useLocation } from 'react-router-dom'
// import {
//   HomeIcon,
//   InformationCircleIcon,
//   NewspaperIcon,
//   AcademicCapIcon,
//   PhoneIcon,
// } from '@heroicons/react/24/outline'

// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const location = useLocation()

//   const navItems = [
//     { name: 'Home', path: '/', icon: HomeIcon },
//     { name: 'About', path: '/about', icon: InformationCircleIcon },
//     { name: 'News', path: '/news', icon: NewspaperIcon },
//     { name: 'Academics', path: '/academics', icon: AcademicCapIcon },
//     { name: 'Contact', path: '/contact', icon: PhoneIcon },
//   ]

//   return (
//     <>
//       <nav className="bg-white shadow-sm sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="flex justify-between items-center h-16">
//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-6">
//               {navItems.map((item) => (
//                 <NavLink
//                   key={item.name}
//                   to={item.path}
//                   className={({ isActive }) => 
//                     `flex items-center px-3 py-2 text-sm font-medium ${
//                       isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
//                     }`
//                   }
//                   end
//                 >
//                   <item.icon className="h-5 w-5 mr-2" />
//                   {item.name}
//                 </NavLink>
//               ))}
//             </div>

//             {/* Mobile Menu Button */}
//             <div className="md:hidden">
//               <button
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                 className="p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
//               >
//                 {isMenuOpen ? (
//                   <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 ) : (
//                   <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                   </svg>
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Menu */}
//           {isMenuOpen && (
//             <div className="md:hidden pb-4">
//               <div className="space-y-1">
//                 {navItems.map((item) => (
//                   <NavLink
//                     key={item.name}
//                     to={item.path}
//                     onClick={() => setIsMenuOpen(false)}
//                     className={({ isActive }) => 
//                       `flex items-center px-4 py-3 text-base font-medium ${
//                         isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
//                       }`
//                     }
//                     end
//                   >
//                     <item.icon className="h-6 w-6 mr-3" />
//                     {item.name}
//                   </NavLink>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       </nav>

//       {/* News Categories Navigation - Only shown on News page */}
//       {location.pathname === '/news' && (
//         <nav className="bg-white shadow-md sticky top-16 z-10">
//           <div className="container mx-auto px-4 overflow-x-auto">
//             <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center">
//               {['all', 'academics', 'sports', 'events', 'arts', 'opinion'].map((category) => (
//                 <NavLink
//                   key={category}
//                   to={`/news?category=${category}`}
//                   className={({ isActive }) => 
//                     `px-4 py-3 font-medium whitespace-nowrap ${
//                       isActive 
//                         ? `text-${getColor(category)}-600 border-b-2 border-${getColor(category)}-600` 
//                         : 'text-gray-600 hover:text-gray-800'
//                     }`
//                   }
//                 >
//                   {category.charAt(0).toUpperCase() + category.slice(1)} News
//                 </NavLink>
//               ))}
//             </div>
//           </div>
//         </nav>
//       )}
//     </>
//   )
// }

// // Helper function for category colors
// function getColor(category) {
//   const colors = {
//     all: 'indigo',
//     academics: 'blue',
//     sports: 'green',
//     events: 'purple',
//     arts: 'pink',
//     opinion: 'orange'
//   }
//   return colors[category] || 'gray'
// }



































































// import { useState } from 'react';
// import { NavLink, useLocation } from 'react-router-dom';
// import {
//   HomeIcon,
//   InformationCircleIcon,
//   NewspaperIcon,
//   AcademicCapIcon,
//   PhoneIcon,
// } from '@heroicons/react/24/outline';

// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const location = useLocation();

//   const navItems = [
//     { name: 'Home', path: '/', icon: HomeIcon },
//     { name: 'About', path: '/about', icon: InformationCircleIcon },
//     { name: 'News', path: '/news', icon: NewspaperIcon },
//     { name: 'Academics', path: '/academics', icon: AcademicCapIcon },
//     { name: 'Contact', path: '/contact', icon: PhoneIcon },
//   ];

//   return (
//     <>
//       <nav className="bg-white shadow-sm sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="flex justify-between items-center h-16">
//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-6">
//               {navItems.map((item) => (
//                 <NavLink
//                   key={item.name}
//                   to={item.path}
//                   className={({ isActive }) => 
//                     `flex items-center px-3 py-2 text-sm font-medium ${
//                       isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
//                     }`
//                   }
//                   end
//                 >
//                   <item.icon className="h-5 w-5 mr-2" />
//                   {item.name}
//                 </NavLink>
//               ))}
//             </div>

//             {/* Mobile Menu Button */}
//             <div className="md:hidden">
//               <button
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                 className="p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
//               >
//                 {isMenuOpen ? (
//                   <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 ) : (
//                   <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                   </svg>
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Menu */}
//           {isMenuOpen && (
//             <div className="md:hidden pb-4">
//               <div className="space-y-1">
//                 {navItems.map((item) => (
//                   <NavLink
//                     key={item.name}
//                     to={item.path}
//                     onClick={() => setIsMenuOpen(false)}
//                     className={({ isActive }) => 
//                       `flex items-center px-4 py-3 text-base font-medium ${
//                         isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
//                       }`
//                     }
//                     end
//                   >
//                     <item.icon className="h-6 w-6 mr-3" />
//                     {item.name}
//                   </NavLink>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       </nav>

//       {/* News Categories Navigation - Only shown on News page */}
//       {location.pathname === '/news' && (
//         <nav className="bg-white shadow-md sticky top-16 z-10">
//           <div className="container mx-auto px-4 overflow-x-auto">
//             <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center">
//               {['all', 'academics', 'sports', 'events', 'arts', 'opinion'].map((category) => (
//                 <NavLink
//                   key={category}
//                   to={`/news?category=${category}`}
//                   className={({ isActive }) => 
//                     `px-4 py-3 font-medium whitespace-nowrap ${
//                       isActive 
//                         ? `text-${getColor(category)}-600 border-b-2 border-${getColor(category)}-600` 
//                         : 'text-gray-600 hover:text-gray-800'
//                     }`
//                   }
//                 >
//                   {category.charAt(0).toUpperCase() + category.slice(1)} News
//                 </NavLink>
//               ))}
//             </div>
//           </div>
//         </nav>
//       )}
//     </>
//   );
// }

// // Helper function for category colors
// function getColor(category) {
//   const colors = {
//     all: 'indigo',
//     academics: 'blue',
//     sports: 'green',
//     events: 'purple',
//     arts: 'pink',
//     opinion: 'orange'
//   };
//   return colors[category] || 'gray';
// }











import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HomeIcon,
  InformationCircleIcon,
  NewspaperIcon,
  AcademicCapIcon,
  UserIcon,
  PhoneIcon,
  ArrowRightOnRectangleIcon,
  UserPlusIcon
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navigation items
  const navItems = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'About', path: '/about', icon: InformationCircleIcon },
    { name: 'News', path: '/news', icon: NewspaperIcon },
    { name: 'Academics', path: '/academics', icon: AcademicCapIcon },
    { name: 'Contact', path: '/contact', icon: PhoneIcon },
  ];

  // Auth items (commented out but available if needed)
  // const authItems = [
  //   { name: 'Login', path: '/login', icon: ArrowRightOnRectangleIcon },
  //   { name: 'Sign Up', path: '/signup', icon: UserPlusIcon }
  // ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img 
              className="h-8 w-auto" 
              src="data:image/jpeg;base64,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"  
              alt="Logo" 
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                <item.icon className="h-5 w-5 mr-2" />
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center px-4 py-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                <item.icon className="h-6 w-6 mr-3" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;






























































































      {/* nav */}

//  <nav className="bg-white shadow-md sticky top-0 z-10">
//          <div className="container mx-auto px-4">
//            <div className="flex flex-wrap justify-center md:justify-start">
//            <button 
//               onClick={() => setActiveTab('all')}
//               className={`px-4 py-3 font-medium ${activeTab === 'all' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-600 hover:text-indigo-500'}`}
//             >
//               All News
//             </button>
//             <button 
//               onClick={() => setActiveTab('academics')}
//               className={`px-4 py-3 font-medium ${activeTab === 'academics' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-500'}`}
//             >
//               Academics
//             </button>
//             <button 
//               onClick={() => setActiveTab('sports')}
//               className={`px-4 py-3 font-medium ${activeTab === 'sports' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-600 hover:text-green-500'}`}
//             >      {/* nav */}

//  <nav className="bg-white shadow-md sticky top-0 z-10">
//          <div className="container mx-auto px-4">
//            <div className="flex flex-wrap justify-center md:justify-start">
//            <button 
//               onClick={() => setActiveTab('all')}
//               className={`px-4 py-3 font-medium ${activeTab === 'all' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-600 hover:text-indigo-500'}`}
//             >
//               All News
//             </button>
//             <button 
//               onClick={() => setActiveTab('academics')}
//               className={`px-4 py-3 font-medium ${activeTab === 'academics' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-500'}`}
//             >
//               Academics
//             </button>
//             <button 
//               onClick={() => setActiveTab('sports')}
//               className={`px-4 py-3 font-medium ${activeTab === 'sports' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-600 hover:text-green-500'}`}
//             >
//               Sports
//             </button>
//             <button 
//               onClick={() => setActiveTab('events')}
//               className={`px-4 py-3 font-medium ${activeTab === 'events' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-purple-500'}`}
//             >
//               Events
//             </button>
//             <button 
//               onClick={() => setActiveTab('arts')}
//               className={`px-4 py-3 font-medium ${activeTab === 'arts' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-600 hover:text-pink-500'}`}
//             >
//               Arts
//             </button>
//             <button 
//               onClick={() => setActiveTab('opinion')}
//               className={`px-4 py-3 font-medium ${activeTab === 'opinion' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-600 hover:text-orange-500'}`}
//             >
//               Opinion
//             </button>
//           </div>
//         </div>
//       </nav>

//               {/* nav */}
//               Sports
//             </button>
//             <button 
//               onClick={() => setActiveTab('events')}
//               className={`px-4 py-3 font-medium ${activeTab === 'events' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-purple-500'}`}
//             >
//               Events
//             </button>
//             <button 
//               onClick={() => setActiveTab('arts')}
//               className={`px-4 py-3 font-medium ${activeTab === 'arts' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-600 hover:text-pink-500'}`}
//             >
//               Arts
//             </button>
//             <button 
//               onClick={() => setActiveTab('opinion')}
//               className={`px-4 py-3 font-medium ${activeTab === 'opinion' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-600 hover:text-orange-500'}`}
//             >
//               Opinion
//             </button>
//           </div>
//         </div>
//       </nav>

              {/* nav */}
















// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   HomeIcon,
//   InformationCircleIcon,
//   NewspaperIcon,
//   AcademicCapIcon,
//   UserIcon,
//   PhoneIcon,
//   ArrowRightOnRectangleIcon, // instead of LoginIcon
//   UserPlusIcon               // instead of UserAddIcon
// } from '@heroicons/react/24/outline';


// export default function Navbar() {

//   //  const [activeTab, setActiveTab] = useState('all');
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const navItems = [
//     { name: 'Home', path: '/', icon: HomeIcon },
//     { name: 'About', path: '/about', icon: InformationCircleIcon },
//     { name: 'News', path: '/news', icon: NewspaperIcon },
//     { name: 'Academics', path: '/academics', icon: AcademicCapIcon },
//     // { name: 'Student', path: '/student', icon: UserIcon },
//     { name: 'Contact', path: '/contact', icon: PhoneIcon },
//   ];

// //   const authItems = [
// //     { name: 'Login', path: '/login', icon: ArrowRightOnRectangleIcon },
// //     { name: 'Sign Up', path: '/signup', icon: UserPlusIcon  }
// //   ];

//   return (
//     <>
//     <nav className="bg-white shadow-sm sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="flex-shrink-0 flex items-center">
//             <img className="h-8 w-auto" src="data:image/jpeg;base64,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" alt="Logo" />
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-6">
//             {navItems.map((item) => (
//               <Link
//                 key={item.name}
//                 to={item.path}
//                 className="flex items-center text-gray-700
//                  hover:text-blue-600 px-3 py-2 
//                  text-sm font-medium transition-colors"
//               >
//                 <item.icon className="h-5 w-5 mr-2" />
//                 {item.name}
//               </Link>
//             ))}
//             {/* <div className="flex items-center space-x-4 ml-4">
//               {authItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.path}
//                   className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
//                     item.name === 'Sign Up' 
//                       ? 'bg-blue-600 text-white hover:bg-blue-700' 
//                       : 'text-gray-700 hover:text-blue-600'
//                   }`}
//                 >
//                   <item.icon className="h-5 w-5 mr-2" />
//                   {item.name}
//                 </Link>
//               ))}
//             </div> */}
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
//             >
//               {isMenuOpen ? (
//                 <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               ) : (
//                 <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden pb-4">
//             <div className="space-y-1">
//               {navItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.path}
//                   onClick={() => setIsMenuOpen(false)}
//                   className="flex items-center px-4 py-3 text-base 
//                   font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//                 >
//                   <item.icon className="h-6 w-6 mr-3" />
//                   {item.name}
//                 </Link>
//               ))}
//             </div>
//             {/* <div className="pt-4 mt-2 border-t border-gray-200">
//               {authItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.path}
//                   onClick={() => setIsMenuOpen(false)}
//                   className={`flex items-center justify-center px-4 py-3 text-base 
//                     font-medium rounded-md mx-2 ${
//                     item.name === 'Sign Up' 
//                       ? 'bg-blue-600 text-white hover:bg-blue-700' 
//                       : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
//                   }`}
//                 >
//                   <item.icon className="h-6 w-6 mr-3" />
//                   {item.name}
//                 </Link>
//               ))}
//             </div> */}
//           </div>
//         )}
//       </div>
//     </nav>


    
//       </>
//   );
// }


















  {/* Navigation */}
      // <nav className="bg-white shadow-md sticky top-0 z-10">
      //   <div className="container mx-auto px-4">
      //     <div className="flex flex-wrap justify-center md:justify-start">
      //       <button 
      //         onClick={() => setActiveTab('all')}
      //         className={`px-4 py-3 font-medium ${activeTab === 'all' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-600 hover:text-indigo-500'}`}
      //       >
      //         All News
      //       </button>
      //       <button 
      //         onClick={() => setActiveTab('academics')}
      //         className={`px-4 py-3 font-medium ${activeTab === 'academics' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-500'}`}
      //       >
      //         Academics
      //       </button>
      //       <button 
      //         onClick={() => setActiveTab('sports')}
      //         className={`px-4 py-3 font-medium ${activeTab === 'sports' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-600 hover:text-green-500'}`}
      //       >
      //         Sports
      //       </button>
      //       <button 
      //         onClick={() => setActiveTab('events')}
      //         className={`px-4 py-3 font-medium ${activeTab === 'events' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-purple-500'}`}
      //       >
      //         Events
      //       </button>
      //       <button 
      //         onClick={() => setActiveTab('arts')}
      //         className={`px-4 py-3 font-medium ${activeTab === 'arts' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-600 hover:text-pink-500'}`}
      //       >
      //         Arts
      //       </button>
      //       <button 
      //         onClick={() => setActiveTab('opinion')}
      //         className={`px-4 py-3 font-medium ${activeTab === 'opinion' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-600 hover:text-orange-500'}`}
      //       >
      //         Opinion
      //       </button>
      //     </div>
      //   </div>
      // </nav>


















// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';

// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   return (
//     <>
//       <nav className="bg-white shadow-sm sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="flex justify-between items-center h-16">
//             {/* Logo Section */}
//             <div className="flex-shrink-0 flex items-center">
//               <img 
//                 className="h-8 w-auto" 
//                 src="/logo.png" 
//                 alt="Your Logo" 
//               />
//             </div>
            
//             {/* Desktop Navigation Links */}
//             <div className="hidden md:flex space-x-8">
//               <Link 
//                 to="/" 
//                 className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
//               >
//                 Home
//               </Link>
//               <Link 
//                 to="/about" 
//                 className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
//               >
//                 About
//               </Link>
//               <Link 
//                 to="/news" 
//                 className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
//               >
//                 News
//               </Link>
//               <Link 
//                 to="/academics" 
//                 className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
//               >
//                 Academics
//               </Link>
//               <Link 
//                 to="/student" 
//                 className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
//               >
//                 Student
//               </Link>
//               <Link 
//                 to="/contact" 
//                 className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
//               >
//                 Contact
//               </Link>
//             </div>
            
//             {/* Desktop Auth Buttons */}
//             <div className="hidden md:flex items-center space-x-4">
//               <Link 
//                 to="/login" 
//                 className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
//               >
//                 Login
//               </Link>
//               <Link 
//                 to="/signup" 
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 shadow-sm"
//               >
//                 Sign Up
//               </Link>
//             </div>

//             {/* Mobile menu button */}
//             <div className="md:hidden flex items-center">
//               <button
//                 onClick={toggleMenu}
//                 className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
//                 aria-expanded="false"
//               >
//                 <span className="sr-only">Open main menu</span>
//                 {!isMenuOpen ? (
//                   <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                   </svg>
//                 ) : (
//                   <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//             <Link 
//               to="/" 
//               className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//               onClick={toggleMenu}
//             >
//               Home
//             </Link>
//             <Link 
//               to="/about" 
//               className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//               onClick={toggleMenu}
//             >
//               About
//             </Link>
//             <Link 
//               to="/news" 
//               className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//               onClick={toggleMenu}
//             >
//               News
//             </Link>
//             <Link 
//               to="/academics" 
//               className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//               onClick={toggleMenu}
//             >
//               Academics
//             </Link>
//             <Link 
//               to="/student" 
//               className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//               onClick={toggleMenu}
//             >
//               Student
//             </Link>
//             <Link 
//               to="/contact" 
//               className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//               onClick={toggleMenu}
//             >
//               Contact
//             </Link>
//             <div className="pt-4 pb-2 border-t border-gray-200">
//               <Link 
//                 to="/login" 
//                 className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//                 onClick={toggleMenu}
//               >
//                 Login
//               </Link>
//               <Link 
//                 to="/signup" 
//                 className="block w-full mt-2 px-3 py-2 rounded-md text-base font-medium text-center text-white bg-blue-600 hover:bg-blue-700"
//                 onClick={toggleMenu}
//               >
//                 Sign Up
//               </Link>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </>
//   )
// }





// // ✅ All imports must be at the top
// import { useState } from 'react';
// import { Link } from 'react-router-dom';

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const links = [
//     { name: 'Home', path: '/' },
//     { name: 'About', path: '/about' },
//     { name: 'Services', path: '/services' },
//     { name: 'Contact', path: '/contact' },
//   ];

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-6xl mx-auto px-4">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="flex items-center">
//             <Link to="/" className="text-xl font-bold text-blue-600">
//               Logo
//             </Link>
//           </div>

//           {/* Desktop Nav */}
//           <div className="hidden md:flex space-x-8">
//             {links.map((link) => (
//               <Link 
//                 key={link.name}
//                 to={link.path}
//                 className="text-gray-700 hover:text-blue-600 transition-colors"
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="text-gray-700 hover:text-blue-600 focus:outline-none"
//             >
//               {!isMenuOpen ? (
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               ) : (
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden pb-4">
//             {links.map((link) => (
//               <Link
//                 key={link.name}
//                 to={link.path}
//                 className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
