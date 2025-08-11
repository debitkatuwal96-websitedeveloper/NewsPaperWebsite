import { useState, useEffect } from 'react'
import Footer from '../../components/Footer'

export default function Academics() {

 const [activeTab, setActiveTab] = useState('news');
  const [currentSlide, setCurrentSlide] = useState(0);

  // Academic news data
  const academicNews = [
    {
      id: 1,
      title: "New STEM Lab Opens with Cutting-Edge Technology",
      summary: "State-of-the-art facility will transform science education at our school",
      content: "The new STEM lab features 3D printers, robotics equipment, and virtual reality stations that will allow students to engage in hands-on learning experiences across all science disciplines.",
      date: "May 18, 2023",
      image: "/images/stemlabsopen.jpg",
      views: 189,
      isFeatured: true
    },
    {
      id: 2,
      title: "Debate Team Advances to National Championships",
      summary: "Students qualify after impressive regional tournament performance",
      date: "May 5, 2023",
      image: "/images/DebateTeamAdvances.jpg",
      views: 142,
      isFeatured: false
    },
    {
      id: 3,
      title: "School Introduces Advanced Computer Science Program",
      summary: "New curriculum includes AI and machine learning modules",
      date: "April 28, 2023",
      image: "/images/SchoolScienceProgram.jpg",
      views: 205,
      isFeatured: true
    }
  ];

  // Academic programs data
  const academicPrograms = [
    {
      id: 1,
      name: "STEM Excellence Program",
      description: "Advanced courses in science, technology, engineering, and mathematics with research opportunities",
      icon: "🧪"
    },
    {
      id: 2,
      name: "Humanities Scholars",
      description: "Interdisciplinary program combining literature, history, and philosophy with guest lectures",
      icon: "📚"
    },
    {
      id: 3,
      name: "Global Languages Initiative",
      description: "Intensive language programs with study abroad opportunities",
      icon: "🌍"
    }
  ];

  // Academic calendar events
  const academicEvents = [
    {
      id: 1,
      title: "Final Exams Week",
      date: "June 5-9, 2023",
      description: "All grades - regular class schedule"
    },
    {
      id: 2,
      title: "Science Fair Judging",
      date: "June 12, 2023",
      description: "Gymnasium, 9:00 AM - 2:00 PM"
    },
    {
      id: 3,
      title: "Honors Convocation",
      date: "June 15, 2023",
      description: "Auditorium, 6:00 PM"
    }
  ];

  // Featured academic achievements
  const achievements = [
    "3 students named National Merit Finalists",
    "Robotics team qualifies for world championship",
    "School ranked in top 10% for college readiness",
    "100% pass rate on AP Calculus exam"
  ];

  // Auto-rotate featured news
  useEffect(() => {
    const featured = academicNews.filter(news => news.isFeatured);
    if (featured.length > 1) {
      const interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % featured.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, []);


  return (
    <>
    
     <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-indigo-900 mb-4">Academics</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Excellence in education through innovative programs, dedicated faculty, and student achievement
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200 mb-8">
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'news' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('news')}
        >
          News
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'programs' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('programs')}
        >
          Programs
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'calendar' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('calendar')}
        >
          Calendar
        </button>
      </div>

      {/* Academic News Tab */}
      {activeTab === 'news' && (
        <div>
          {/* Featured News Carousel */}
          <div className="relative bg-white rounded-xl shadow-lg overflow-hidden mb-12">
            <div className="relative h-96 w-full">
              {academicNews.filter(news => news.isFeatured).map((news, index) => (
                <div 
                  key={news.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                >
                  <div className="md:flex h-full">
                    <div className="md:w-1/2 h-full flex items-center justify-center overflow-hidden relative">
                      <img 
                        src={news.image} 
                        alt={news.title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                        <h2 className="text-2xl font-bold text-white">Featured Academic News</h2>
                      </div>
                    </div>
                    <div className="p-8 md:w-1/2">
                      <h3 className="text-2xl font-bold mb-3 text-gray-800">{news.title}</h3>
                      <p className="text-gray-600 italic mb-4">{news.summary}</p>
                      <p className="mb-6 text-gray-700 leading-relaxed">{news.content}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">{news.date}</span>
                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                          Read Full Story
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
              {academicNews.filter(news => news.isFeatured).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full ${index === currentSlide ? 'bg-indigo-600' : 'bg-gray-300'}`}
                />
              ))}
            </div>
          </div>

          {/* All Academic News */}
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-indigo-200 text-indigo-900">
            Latest Academic News
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {academicNews.map((news) => (
              <div key={news.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{news.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{news.summary}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">{news.date}</span>
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Academic Achievements */}
          <div className="bg-indigo-50 rounded-xl p-6 mb-12">
            <h2 className="text-2xl font-bold mb-4 text-indigo-900">Recent Achievements</h2>
            <ul className="grid md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-gray-800">{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Academic Programs Tab */}
      {activeTab === 'programs' && (
        <div>
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-indigo-200 text-indigo-900">
            Academic Programs
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {academicPrograms.map((program) => (
              <div key={program.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{program.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{program.name}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>
                <button className="text-indigo-600 hover:text-indigo-800 font-medium">
                  Learn More →
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-12">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Curriculum Overview</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-2 text-gray-800">Core Subjects</h4>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2 py-1 rounded mr-2">1</span>
                    <span>Mathematics</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2 py-1 rounded mr-2">2</span>
                    <span>Science</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2 py-1 rounded mr-2">3</span>
                    <span>Language Arts</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2 text-gray-800">Electives</h4>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2 py-1 rounded mr-2">1</span>
                    <span>Computer Science</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2 py-1 rounded mr-2">2</span>
                    <span>Visual Arts</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2 py-1 rounded mr-2">3</span>
                    <span>Music Theory</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Academic Calendar Tab */}
      {activeTab === 'calendar' && (
        <div>
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-indigo-200 text-indigo-900">
            Academic Calendar
          </h2>
          <div className="bg-white rounded-xl shadow-md overflow-hidden mb-12">
            <div className="p-6">
              {academicEvents.map((event) => (
                <div key={event.id} className="mb-6 pb-6 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
                  <div className="flex items-start">
                    <div className="bg-indigo-100 text-indigo-800 rounded-lg p-3 mr-4 text-center min-w-[80px]">
                      <div className="text-xs uppercase text-indigo-600">Event</div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-1 text-gray-800">{event.title}</h3>
                      <p className="text-indigo-600 font-medium mb-2">{event.date}</p>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Important Dates</h3>
              <ul className="space-y-4">
                <li>
                  <div className="font-medium text-gray-800">First Day of School</div>
                  <div className="text-sm text-gray-500">August 28, 2023</div>
                </li>
                <li>
                  <div className="font-medium text-gray-800">Parent-Teacher Conferences</div>
                  <div className="text-sm text-gray-500">October 12-13, 2023</div>
                </li>
                <li>
                  <div className="font-medium text-gray-800">Winter Break</div>
                  <div className="text-sm text-gray-500">December 22 - January 5</div>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Grading Periods</h3>
              <ul className="space-y-4">
                <li>
                  <div className="font-medium text-gray-800">First Quarter Ends</div>
                  <div className="text-sm text-gray-500">October 27, 2023</div>
                </li>
                <li>
                  <div className="font-medium text-gray-800">Second Quarter Ends</div>
                  <div className="text-sm text-gray-500">January 19, 2024</div>
                </li>
                <li>
                  <div className="font-medium text-gray-800">Third Quarter Ends</div>
                  <div className="text-sm text-gray-500">March 22, 2024</div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>


  {/* Footer */}
<Footer />

    </>
  )
}
