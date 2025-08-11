import React from 'react'
import { FaUsers, FaHistory, FaPenAlt, FaNewspaper, FaAward } from 'react-icons/fa';
import Footer from '../../components/Footer';

export default function About() {
  return (
    <>
      <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* <header className="bg-indigo-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0 text-center md:text-left">
              <h1 className="text-3xl font-bold">Puspanjali Post</h1>
              <p className="text-indigo-200">The Voice of Our School Community</p>
            </div>
            {/* <nav className="flex space-x-1 md:space-x-6">
              <a href="/" className="px-3 py-2 rounded hover:bg-indigo-700 font-medium">Home</a>
              <a href="/about" className="px-3 py-2 rounded bg-indigo-700 font-medium">About</a>
              <a href="/contact" className="px-3 py-2 rounded hover:bg-indigo-700 font-medium">Contact</a>
            </nav> */}
          {/* </div>
        </div>
      </header> */} 

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-indigo-900 mb-6">About Puspanjali Post</h1>
            <p className="text-xl text-gray-700 mb-8">
              Student journalism at its finest - informing, engaging, and inspiring our school community since 1995.
            </p>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <img 
                src="/images/Staffworking.jpg" 
                alt="Puspanjali Post staff working" 
                className="w-full h-64 md:h-96 object-cover rounded-lg mb-6"
              />
              <p className="text-gray-700 text-lg">
                The Puspanjali Post team working on the latest edition in our newsroom.
              </p>
            </div>
          </div>
        </section>

        {/* Our Mission */}
        <section className="mb-16 bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 bg-indigo-100 p-8 md:p-12 flex items-center">
              <div>
                <h2 className="text-3xl font-bold text-indigo-900 mb-4">Our Mission</h2>
                <p className="text-gray-700 text-lg mb-6">
                  To provide accurate, timely, and relevant news while fostering journalistic excellence and giving students a voice in our school community.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-indigo-200 text-indigo-800 px-3 py-1 rounded-full text-sm">Truth</span>
                  <span className="bg-indigo-200 text-indigo-800 px-3 py-1 rounded-full text-sm">Integrity</span>
                  <span className="bg-indigo-200 text-indigo-800 px-3 py-1 rounded-full text-sm">Creativity</span>
                  <span className="bg-indigo-200 text-indigo-800 px-3 py-1 rounded-full text-sm">Community</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">What We Stand For</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-2 rounded-full mr-4">
                    <FaPenAlt className="text-indigo-700 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Student Journalism</h4>
                    <p className="text-gray-600">Providing a platform for student voices and perspectives</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-2 rounded-full mr-4">
                    <FaNewspaper className="text-indigo-700 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Quality Reporting</h4>
                    <p className="text-gray-600">Delivering accurate, well-researched news stories</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-2 rounded-full mr-4">
                    <FaUsers className="text-indigo-700 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Community Building</h4>
                    <p className="text-gray-600">Connecting students, teachers, and families through news</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Our History */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-indigo-900 mb-4">Our History</h2>
            <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                <img 
                  src="/images/Firstpuspanjalipost.jpg" 
                  alt="First edition of Puspanjali Post" 
                  className="w-full rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-500 mt-2">The first edition of Puspanjali Post, 1995</p>
              </div>
              <div className="md:w-1/2">
                <div className="relative pl-8 border-l-2 border-indigo-200">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-600 rounded-full"></div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">1995 - Founding</h3>
                  <p className="text-gray-700 mb-6">
                    Established by English teacher Mrs. Mehta and a group of 8 students who wanted to create a platform for student voices.
                  </p>
                  
                  <div className="absolute -left-2 top-24 w-4 h-4 bg-indigo-600 rounded-full"></div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">2002 - First Website</h3>
                  <p className="text-gray-700 mb-6">
                    Launched our first digital edition, becoming one of the first school newspapers in the region to go online.
                  </p>
                  
                  <div className="absolute -left-2 top-48 w-4 h-4 bg-indigo-600 rounded-full"></div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">2015 - 20th Anniversary</h3>
                  <p className="text-gray-700 mb-6">
                    Celebrated two decades of student journalism with a special edition featuring alumni contributors.
                  </p>
                  
                  <div className="absolute -left-2 top-72 w-4 h-4 bg-indigo-600 rounded-full"></div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Present Day</h3>
                  <p className="text-gray-700">
                    Now with a staff of 25 students publishing weekly editions both in print and online, reaching over 1,500 readers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-indigo-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dedicated students who work tirelessly to bring you the latest school news
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Priya Patel", role: "Editor-in-Chief", grade: "Grade 12", bio: "Leads our editorial team and oversees all content production", image: "/images/priya.jpg" },
              { name: "Arjun Mehta", role: "Managing Editor", grade: "Grade 12", bio: "Coordinates between departments and manages deadlines", image: "/images/Sauresh.jpg" },
              { name: "Neha Gupta", role: "News Editor", grade: "Grade 11", bio: "Oversees our news reporting team and fact-checking", image: "/images/GirlTeacher.jpg" },
              { name: "Rahul Sharma", role: "Sports Editor", grade: "Grade 11", bio: "Leads our sports coverage and statistics team", image: "/images/student.jpg" },
              { name: "Ananya Singh", role: "Arts Editor", grade: "Grade 10", bio: "Manages our arts, music, and entertainment coverage", image: "/images/priya.jpg" },
              { name: "Vikram Joshi", role: "Photo Editor", grade: "Grade 11", bio: "Leads our photography team and manages visuals", image: "/images/Sauresh.jpg" },
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-2">
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                  <p className="text-indigo-600 font-medium mb-1">{member.role}</p>
                  <p className="text-sm text-gray-500 mb-3">{member.grade}</p>
                  <p className="text-gray-700">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
              View Full Staff List
            </button>
          </div>
        </section>

        {/* Awards & Recognition */}
        <section className="mb-16 bg-indigo-50 rounded-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-indigo-900 mb-2">Awards & Recognition</h2>
            <p className="text-gray-600">Our commitment to excellence in student journalism</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-indigo-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <FaAward className="text-indigo-700 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Best School Newspaper</h3>
              <p className="text-gray-600 mb-2">National Student Media Awards</p>
              <p className="text-sm text-gray-500">2022, 2019, 2017</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-indigo-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <FaAward className="text-indigo-700 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Excellence in Journalism</h3>
              <p className="text-gray-600 mb-2">Youth Press Foundation</p>
              <p className="text-sm text-gray-500">2021, 2018</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-indigo-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <FaAward className="text-indigo-700 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Digital Innovation Award</h3>
              <p className="text-gray-600 mb-2">Student Media Association</p>
              <p className="text-sm text-gray-500">2020</p>
            </div>
          </div>
        </section>

        {/* Join Us */}
        <section className="bg-gradient-to-r from-indigo-700 to-indigo-900 rounded-xl p-8 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Want to Join Our Team?</h2>
            <p className="text-xl text-indigo-100 mb-8">
              We're always looking for passionate students to join our newspaper staff. No experience necessary - we provide training!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-indigo-700 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Apply Now
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-700 transition-colors font-medium">
                Learn More
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
    </>
  )
}
