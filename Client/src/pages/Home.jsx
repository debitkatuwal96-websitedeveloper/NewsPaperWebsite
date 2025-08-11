import { useState, useEffect, useMemo } from 'react';
import Footer from '../components/Footer';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [breakingNews, setBreakingNews] = useState([]);
  const [currentTeacher, setCurrentTeacher] = useState(null);
    const [activeTab, setActiveTab] = useState('all');

  // Sample data with enhanced fields
  const featuredNews = [
    {
      id: 1,
      title: "School Wins Regional Science Fair with Innovative Solar Project",
      summary: "Our team's groundbreaking solar energy solution impressed judges and won first place at the competition.",
      content: "The team, led by science teacher Mr. Sharma, developed a portable solar-powered water purification system that can provide clean drinking water in disaster areas. The project competed against 35 other schools in the regional finals...",
      author: "Priya Patel",
      date: "May 15, 2023",
      category: "Science",
      image: "/images/SolorTEchnology.jpg",
      authorImage: "/images/priya.jpg",
      views: 245,
      isBreaking: true,
      publishedAt: new Date('2023-05-15T09:00:00'),
      expiresAt: new Date('2023-05-16T09:00:00')
    },
    {
      id: 2,
      title: "New STEM Lab Opens with Cutting-Edge Technology",
      summary: "State-of-the-art facility will transform science education at our school",
      content: "The new STEM lab features 3D printers, robotics equipment, and virtual reality stations...",
      author: "Rahul Verma",
      date: "May 18, 2023",
      category: "Academics",
      image: "/images/Cuttinglabystem.jpg",
      authorImage: "/images/Sauresh.jpg",
      views: 189,
      isBreaking: false,
      publishedAt: new Date('2023-05-18T10:00:00'),
      expiresAt: new Date('2023-05-19T10:00:00')
    },
    {
      id: 3,
      title: "Basketball Team Wins Championship in Overtime Thriller",
      summary: "Varsity squad finishes undefeated season with dramatic victory",
      content: "In a game that will be remembered for years, our basketball team clinched the championship...",
      author: "Ananya Singh",
      date: "May 20, 2023",
      category: "Sports",
      image: "/images/Basketteamovewrtime.jpg",
      authorImage: "/images/priya.jpg",
      views: 312,
      isBreaking: true,
      publishedAt: new Date('2023-05-20T18:00:00'),
      expiresAt: new Date('2023-05-21T18:00:00')
    }
  ];

  const news = {
    academics: [
      { 
        id: 4,
        title: "New STEM Lab Opens", 
        summary: "State-of-the-art facility will enhance science education", 
        date: "May 10, 2023", 
        image: "/images/stemlabsopen.jpg",
        views: 120,
        publishedAt: new Date('2023-05-10T08:00:00'),
        expiresAt: new Date('2023-05-11T08:00:00')
      },
      { 
        id: 5,
        title: "Debate Team Advances", 
        summary: "Students qualify for national championships", 
        date: "May 5, 2023", 
        image: "/images/DebateTeamAdvances.jpg",
        views: 95,
        publishedAt: new Date('2023-05-05T14:00:00'),
        expiresAt: new Date('2023-05-06T14:00:00')
      }
    ],
    sports: [
      { 
        id: 6,
        title: "Basketball Team Wins Championship", 
        summary: "Varsity squad finishes undefeated season", 
        date: "May 12, 2023", 
        image: "/images/schoolbasketeteam.jpg",
        views: 210,
        publishedAt: new Date('2023-05-12T20:00:00'),
        expiresAt: new Date('2023-05-13T20:00:00')
      },
      { 
        id: 7,
        title: "Swim Team Breaks Records", 
        summary: "Three school records fall at regional meet", 
        date: "May 8, 2023", 
        image: "/images/swim.jpg",
        views: 87,
        publishedAt: new Date('2023-05-08T16:00:00'),
        expiresAt: new Date('2023-05-09T16:00:00')
      }
    ],
    events: [
      { 
        id: 8,
        title: "Spring Music Concert", 
        summary: "Annual showcase of student talent", 
        date: "May 20, 2023", 
        time: "7:00 PM", 
        location: "School Auditorium", 
        day: "20", 
        month: "May",
        views: 65,
        publishedAt: new Date('2023-05-01T09:00:00'),
        expiresAt: new Date('2023-05-21T23:59:59')
      },
      { 
        id: 9,
        title: "Career Day", 
        summary: "Professionals from various fields to speak", 
        date: "May 25, 2023", 
        time: "9:00 AM", 
        location: "Gymnasium", 
        day: "25", 
        month: "May",
        views: 78,
        publishedAt: new Date('2023-05-02T09:00:00'),
        expiresAt: new Date('2023-05-26T23:59:59')
      }
    ]
  };

  const events = [
    { 
      id: 10,
      title: "Spring Music Concert", 
      description: "Featuring orchestra, band, and choir performances", 
      date: "May 20, 2023", 
      time: "7:00 PM", 
      location: "School Auditorium", 
      day: "20", 
      month: "May",
      eventDate: new Date('2023-05-20T19:00:00')
    },
    { 
      id: 11,
      title: "Career Day", 
      description: "Meet professionals from various industries", 
      date: "May 25, 2023", 
      time: "9:00 AM - 2:00 PM", 
      location: "Gymnasium", 
      day: "25", 
      month: "May",
      eventDate: new Date('2023-05-25T09:00:00')
    },
    { 
      id: 12,
      title: "Final Exams Begin", 
      description: "All grades", 
      date: "June 5, 2023", 
      time: "8:30 AM", 
      location: "Classrooms", 
      day: "5", 
      month: "Jun",
      eventDate: new Date('2023-06-05T08:30:00')
    },
    { 
      id: 13,
      title: "School Picnic", 
      description: "Annual end-of-year celebration", 
      date: "June 15, 2023", 
      time: "10:00 AM - 3:00 PM", 
      location: "City Park", 
      day: "15", 
      month: "Jun",
      eventDate: new Date('2023-06-15T10:00:00')
    }
  ];

  const achievements = [
    "Rahul Verma selected for National Mathematics Olympiad",
    "Ananya Singh's artwork displayed at city art gallery",
    "Robotics team qualifies for international competition",
    "3 students receive perfect SAT scores"
  ];

  const teachers = [
    {
      id: 1,
      name: "Mr. Sharma",
      subject: "Physics",
      bio: "With 15 years of teaching experience, Mr. Sharma specializes in making complex physics concepts accessible to all students.",
      image: "/images/Sauresh.jpg",
      quote: "Physics is not just about formulas, it's about understanding the universe."
    },
    {
      id: 2,
      name: "Ms. Kapoor",
      subject: "Literature",
      bio: "Ms. Kapoor has published two novels and brings her passion for storytelling to the classroom.",
      image: "/images/Teacherboy.jpg",
      quote: "Every student has a story worth telling."
    },
    {
      id: 3,
      name: "Mr. Gupta",
      subject: "Mathematics",
      bio: "Former engineer who brings real-world applications to math problems.",
      image: "/images/Sauresh.jpg",
      quote: "Math is the language of the universe - let's learn to speak it fluently."
    }
  ];

  // Combine all articles
  const allArticles = [
    ...featuredNews,
    ...news.academics.map(a => ({...a, category: 'academics'})),
    ...news.sports.map(a => ({...a, category: 'sports'})),
    ...news.events.map(a => ({...a, category: 'events'}))
  ];

  // Filter articles based on search
  const filteredArticles = useMemo(() => {
    return allArticles.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.summary.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    }).sort((a, b) => b.publishedAt - a.publishedAt); // Sort by newest first
  }, [allArticles, searchQuery]);

  // Get latest 3-5 articles
  const latestArticles = useMemo(() => {
    return [...allArticles]
      .sort((a, b) => b.publishedAt - a.publishedAt)
      .slice(0, 5);
  }, [allArticles]);

  // Get most popular articles (by views)
  const popularArticles = useMemo(() => {
    return [...allArticles]
      .sort((a, b) => b.views - a.views)
      .slice(0, 5);
  }, [allArticles]);

  // Get upcoming events (next 3)
  const upcomingEvents = useMemo(() => {
    const now = new Date();
    return [...events]
      .filter(event => event.eventDate > now)
      .sort((a, b) => a.eventDate - b.eventDate)
      .slice(0, 3);
  }, [events]);

  // Get breaking news (not expired)
  const activeBreakingNews = useMemo(() => {
    const now = new Date();
    return allArticles.filter(article => 
      article.isBreaking && article.expiresAt > now
    );
  }, [allArticles]);

  // Auto-rotate hero banner
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % featuredNews.length);
    }, 5000); // Rotate every 5 seconds

    return () => clearInterval(interval);
  }, [featuredNews.length]);

  // Auto-update teacher spotlight daily
  useEffect(() => {
    const updateTeacher = () => {
      const today = new Date().getDate();
      const teacherIndex = today % teachers.length;
      setCurrentTeacher(teachers[teacherIndex]);
    };

    updateTeacher();
    const interval = setInterval(updateTeacher, 86400000); // Update daily

    return () => clearInterval(interval);
  }, [teachers]);

  // Auto-update breaking news ticker
  useEffect(() => {
    const updateBreakingNews = () => {
      const now = new Date();
      const activeNews = allArticles.filter(article => 
        article.isBreaking && article.expiresAt > now
      );
      setBreakingNews(activeNews);
    };

    updateBreakingNews();
    const interval = setInterval(updateBreakingNews, 3600000); // Check hourly

    return () => clearInterval(interval);
  }, [allArticles]);

  // Truncate text to 100 characters
  const truncateText = (text, length = 100) => {
    return text.length > length ? text.substring(0, length) + '...' : text;
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-indigo-900 text-white shadow-lg mt-2">


<nav className="bg-white shadow-md sticky top-0 z-10">
         <div className="container mx-auto px-4">
           <div className="flex flex-wrap justify-center md:justify-start">
           <button 
              onClick={() => setActiveTab('all')}
              className={`px-4 py-3 font-medium ${activeTab === 'all' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-600 hover:text-indigo-500'}`}
            >
              All News
            </button>
            <button 
              onClick={() => setActiveTab('academics')}
              className={`px-4 py-3 font-medium ${activeTab === 'academics' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-500'}`}
            >
              Academics
            </button>
            <button 
              onClick={() => setActiveTab('sports')}
              className={`px-4 py-3 font-medium ${activeTab === 'sports' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-600 hover:text-green-500'}`}
            >
              Sports
            </button>
            <button 
              onClick={() => setActiveTab('events')}
              className={`px-4 py-3 font-medium ${activeTab === 'events' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-purple-500'}`}
            >
              Events
            </button>
            <button 
              onClick={() => setActiveTab('arts')}
              className={`px-4 py-3 font-medium ${activeTab === 'arts' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-600 hover:text-pink-500'}`}
            >
              Arts
            </button>
            <button 
              onClick={() => setActiveTab('opinion')}
              className={`px-4 py-3 font-medium ${activeTab === 'opinion' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-600 hover:text-orange-500'}`}
            >
              Opinion
            </button>
          </div>
        </div>
      </nav>

              {/* nav */}


          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center">

        
              
              <div className="mb-4 md:mb-0 text-center md:text-left">
                <h1 className="text-3xl font-bold">Puspanjali Post</h1>
                <p className="text-indigo-200">The Voice of Our School Community</p>
              </div>


      {/* nav */}

 



              <div className="w-full md:w-auto">
                <div className="relative max-w-md mx-auto md:mx-0">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="w-full px-4 py-2 rounded-full border border-white shadow-md bg-transparent text-white focus:outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button className="absolute right-3 top-2 text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Breaking News Ticker */}
        {activeBreakingNews.length > 0 && (
          <div className="bg-red-600 text-white py-2 px-4">
            <div className="container mx-auto">
              <div className="flex items-center">
                <span className="font-bold mr-3 whitespace-nowrap">BREAKING:</span>
                <div className="overflow-hidden">
                  <div className="animate-marquee whitespace-nowrap">
                    {activeBreakingNews.map((news, index) => (
                      <span key={news.id} className="mr-8">
                        {news.title} • 
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <main className="container mx-auto px-4 py-8">
          {/* Hero Banner with Auto-Rotating Featured Stories */}
          <section className="mb-12">
            <div className="relative bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="relative h-96 w-full">
                {featuredNews.map((story, index) => (
                  <div 
                    key={story.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <div className="md:flex h-full">
                      <div className="md:w-1/2 h-full flex items-center justify-center overflow-hidden relative">
                        <img 
                          src={story.image} 
                          alt={story.title} 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                          <h2 className="text-2xl font-bold text-white">
                            {story.isBreaking && (
                              <span className="bg-red-600 text-white text-sm px-2 py-1 rounded mr-2">
                                BREAKING
                              </span>
                            )}
                            Featured Story
                          </h2>
                        </div>
                      </div>
                      <div className="p-8 md:w-1/2">
                        <div className="flex items-center mb-4">
                          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                            {story.category}
                          </span>
                          <span className="ml-3 text-sm text-gray-500">{story.date}</span>
                          <span className="ml-auto text-sm text-gray-500">
                            {story.views} views
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800">{story.title}</h3>
                        <p className="text-gray-600 italic mb-4">{story.summary}</p>
                        <p className="mb-6 text-gray-700 leading-relaxed">{truncateText(story.content)}</p>
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 overflow-hidden">
                            <img src={story.authorImage} alt={story.author} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">By {story.author}</p>
                            <p className="text-xs text-gray-500">Staff Writer</p>
                          </div>
                          <button className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                            Read Full Story
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {featuredNews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full ${index === currentSlide ? 'bg-indigo-600' : 'bg-gray-300'}`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Latest Articles */}
          <section className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">
                Latest News
              </h2>
              <div className="flex items-center">
                <span className="text-sm text-gray-500 mr-2">Sort by:</span>
                <select className="bg-white border border-gray-300 rounded px-3 py-1 text-sm">
                  <option>Newest</option>
                  <option>Oldest</option>
                  <option>Most Popular</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArticles.map((article) => (
                <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="h-48 bg-gray-200 overflow-hidden">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${
                        article.category === 'academics' ? 'bg-blue-100 text-blue-800' :
                        article.category === 'sports' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {article.category}
                      </span>
                      <span className="text-xs text-gray-500">{article.date}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{article.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{truncateText(article.summary)}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">{article.views} views</span>
                      <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center">
                        Read more <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                View All Articles
              </button>
            </div>
          </section>

          {/* Student Life Section */}
          <section className="mb-12 grid md:grid-cols-3 gap-8">
            {/* Upcoming Events */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white p-4">
                  <h3 className="font-bold text-lg flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Upcoming Events
                  </h3>
                </div>
                <div className="p-5">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="mb-5 pb-5 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
                      <div className="flex items-start">
                        <div className="bg-orange-100 text-orange-800 rounded-lg p-2 mr-3 text-center min-w-[50px]">
                          <div className="font-bold text-lg">{event.day}</div>
                          <div className="text-xs uppercase">{event.month}</div>
                        </div>
                        <div>
                          <h4 className="font-bold mb-1 text-gray-800">{event.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{event.time} • {event.location}</p>
                          <p className="text-xs text-gray-500">{truncateText(event.description, 60)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button className="w-full mt-4 bg-orange-100 text-orange-700 py-2 rounded-lg font-medium hover:bg-orange-200 transition-colors">
                    View All Events
                  </button>
                </div>
              </div>
            </div>

            {/* Teacher Spotlight */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl shadow-md overflow-hidden h-full">
                <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-4">
                  <h3 className="font-bold text-lg flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Teacher Spotlight
                  </h3>
                </div>
                {currentTeacher && (
                  <div className="p-5 h-full flex flex-col">
                    <div className="flex flex-col items-center mb-4">
                      <div className="w-24 h-24 rounded-full bg-gray-200 mb-3 overflow-hidden border-4 border-purple-100">
                        <img src={currentTeacher.image} alt={currentTeacher.name} className="w-full h-full object-cover" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-800">{currentTeacher.name}</h4>
                      <p className="text-purple-600 font-medium">{currentTeacher.subject}</p>
                    </div>
                    <blockquote className="italic text-gray-700 mb-4 px-2">
                      "{currentTeacher.quote}"
                    </blockquote>
                    <p className="text-gray-600 text-sm mb-4">{truncateText(currentTeacher.bio, 150)}</p>
                    <button className="mt-auto w-full bg-purple-100 text-purple-700 py-2 rounded-lg font-medium hover:bg-purple-200 transition-colors">
                      Read Full Profile
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Most Popular Articles */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4">
                  <h3 className="font-bold text-lg flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    Most Popular
                  </h3>
                </div>
                <div className="p-5">
                  <div className="space-y-4">
                    {popularArticles.map((article, index) => (
                      <div key={article.id} className="flex items-start p-3 bg-blue-50 rounded-lg">
                        <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="text-gray-800 font-medium">{article.title}</h4>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-xs text-gray-500">{article.category}</span>
                            <span className="text-xs text-gray-500">{article.views} views</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-4 bg-blue-100 text-blue-700 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors">
                    View All Popular Articles
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Photo Gallery */}


<section className="mb-12">
  <div className="flex justify-between items-center mb-6">
    <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">
      Photo Gallery
    </h2>
    <button className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
      View All Photos
      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </div>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {[
      { id: 1, src: '/images/function.jpg', alt: 'Annual Function' },
      { id: 2, src: '/images/Activity.jpg', alt: 'Classroom Activity' },
      { id: 3, src: '/images/lab.jpg', alt: 'Computer Lab' },
      { id: 4, src: '/images/libary.jpg', alt: 'Library' },
      { id: 5, src: '/images/sport.jpg', alt: 'Sports Event' },
      { id: 6, src: '/images/Dance.jpg', alt: 'Cultural Dance' },
      { id: 7, src: '/images/student.jpg', alt: 'Student Presentation' },
      { id: 8, src: '/images/Science.jpg', alt: 'Science Exhibition' },
    ].map((photo) => (
      <div key={photo.id} className="relative group aspect-square rounded-xl overflow-hidden shadow-md">
        <img
          src={photo.src}
          alt={photo.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="bg-white/90 text-gray-800 p-2 rounded-full hover:bg-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    ))}
  </div>
</section>




          {/* <section className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">Photo Gallery</h2>
              <button className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
                View All Photos <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} className="relative group aspect-square rounded-xl overflow-hidden shadow-md">
                  <img 
                    src={`/images/gallery-${i}.jpg`} 
                    alt={`Gallery item ${i}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="bg-white/90 text-gray-800 p-2 rounded-full hover:bg-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section> */}

          {/* Opinion Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 border-b-2 border-indigo-200 pb-3 text-indigo-900">Opinion</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Featured Opinion */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gray-300 mr-3 overflow-hidden">
                      <img src="/images/Teacherboy.jpg" alt="Student" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Rahul Verma</p>
                      <p className="text-xs text-gray-500">Grade 11</p>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">Why We Need More Extracurricular Options</h3>
                  <p className="text-gray-700 mb-4">As students, we're often told to explore our interests, but with limited club options, many of us don't get that opportunity. The school currently offers 12 clubs, but compared to neighboring schools that average 25+ options, we're falling behind...</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">May 10, 2023</span>
                    <button className="text-orange-600 hover:text-orange-800 text-sm font-medium">
                      Read Full Opinion →
                    </button>
                  </div>
                </div>
              </div>

              {/* Opinion List */}
              <div>
                {[
                  {title: "School Lunch Quality Needs Improvement", author: "Ananya Singh", date: "May 8, 2023"},
                  {title: "The Benefits of Later School Start Times", author: "Arjun Patel", date: "May 5, 2023"},
                  {title: "Why Mental Health Days Should Be Excused", author: "Neha Gupta", date: "May 3, 2023"}
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-lg shadow-sm p-4 mb-4 last:mb-0">
                    <h4 className="font-bold mb-1 text-gray-800">{item.title}</h4>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">By {item.author}</span>
                      <span className="text-xs text-gray-500">{item.date}</span>
                    </div>
                  </div>
                ))}
                <button className="w-full mt-2 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  View All Opinion Pieces
                </button>
              </div>
            </div>
          </section>

          {/* Newsletter Signup */}
          <section className="mb-12">
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-xl p-8 text-white">
              <div className="md:flex items-center">
                <div className="md:w-2/3 mb-6 md:mb-0">
                  <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
                  <p className="text-indigo-100">Subscribe to our monthly newsletter to get the latest school news, events, and achievements delivered to your inbox.</p>
                </div>
                <div className="md:w-1/3">
                  <form className="flex">
                    <input 
                      type="email" 
                      placeholder="Your email" 
                      className="px-4 py-3 rounded-l-lg w-full text-gray-800 focus:outline-none"
                    />
                    <button 
                      type="submit" 
                      className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-r-lg font-medium transition-colors"
                    >
                      Subscribe
                    </button>
                  </form>
                </div>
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
























































































































































































// import { useState, useEffect } from 'react';
// import { FaArrowRight, FaArrowLeft, FaPlay, FaUserTie, FaLaptopCode, FaChartLine, FaStar } from 'react-icons/fa';

// const Home = () => {
//   // Carousel state
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const images = [
//     '/images/tech1.jpg',
//     '/images/tech2.jpg',
//     '/images/tech3.jpg',
//   ];

//   // Auto-rotate carousel
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   // Stats counter animation
//   const [stats, setStats] = useState({
//     projects: 0,
//     experience: 0,
//     students: 0,
//     satisfaction: 0
//   });

//   useEffect(() => {
//     const duration = 2000;
//     const startTime = Date.now();
    
//     const animateCounters = () => {
//       const progress = Math.min(1, (Date.now() - startTime) / duration);
      
//       setStats({
//         projects: Math.floor(progress * 50),
//         experience: Math.floor(progress * 10),
//         students: Math.floor(progress * 200),
//         satisfaction: progress === 1 ? 100 : Math.floor(progress * 95)
//       });
      
//       if (progress < 1) requestAnimationFrame(animateCounters);
//     };
    
//     animateCounters();
//   }, []);

//   // Data arrays
//   const services = [
//     { name: 'MongoDB', description: 'Secure NoSQL solutions with encryption at rest', icon: '📊' },
//     { name: 'Express.js', description: 'Robust APIs with security middleware built-in', icon: '🚀' },
//     { name: 'React.js', description: 'SPAs with XSS protection and CSP compliance', icon: '⚛️' },
//     { name: 'Node.js', description: 'High-performance servers with rate limiting', icon: '🖥️' },
//     { name: 'Web Security', description: 'Penetration testing & vulnerability audits', icon: '🔒' },
//     { name: 'DevOps', description: 'Secure CI/CD pipelines and infrastructure', icon: '🔧' }
//   ];

//   const features = [
//     { title: 'Real Projects', description: 'Work on actual client applications', icon: <FaLaptopCode className="text-4xl mb-4 text-blue-600" /> },
//     { title: 'Career Support', description: 'Resume reviews and interview prep', icon: <FaUserTie className="text-4xl mb-4 text-blue-600" /> },
//     { title: 'Affordable Pricing', description: 'Quality training without the high cost', icon: <FaChartLine className="text-4xl mb-4 text-blue-600" /> },
//     { title: 'MERN-Only Focus', description: 'Deep expertise in one stack', icon: <FaStar className="text-4xl mb-4 text-blue-600" /> }
//   ];

//   const team = [
//     { name: 'Alex Johnson', role: 'Lead Full-Stack Dev', bio: '8+ years building secure MERN applications', img: '/images/team1.jpg' },
//     { name: 'Samira Khan', role: 'Security Specialist', bio: 'OWASP contributor and pentester', img: '/images/team2.jpg' },
//     { name: 'James Wilson', role: 'Training Director', bio: 'Helped 100+ students transition to dev roles', img: '/images/team3.jpg' }
//   ];

//   const testimonials = [
//     { name: 'Sarah M.', company: 'TechStart Inc', quote: 'Their security-first approach saved us from potential breaches', img: '/images/client1.jpg' },
//     { name: 'David L.', company: 'Digital Solutions', quote: 'The team delivered beyond expectations on tight deadlines', img: '/images/client2.jpg' },
//     { name: 'Priya K.', company: 'EduTech', quote: 'Our training program graduates are now leading our dev teams', img: '/images/client3.jpg' }
//   ];

//   const blogPosts = [
//     { title: 'Securing Your MERN Applications', excerpt: 'Best practices for authentication and authorization', img: '/images/blog1.jpg' },
//     { title: 'Performance Optimization Tips', excerpt: 'How we improved our app speed by 300%', img: '/images/blog2.jpg' },
//     { title: 'The Future of Full-Stack', excerpt: 'Emerging trends in JavaScript development', img: '/images/blog3.jpg' }
//   ];

//   const projects = [
//     { name: 'Healthcare Portal', description: 'HIPAA-compliant patient management system', img: '/images/project1.jpg', tags: ['Web App', 'Security'] },
//     { name: 'E-learning Platform', description: 'Scalable course delivery with React', img: '/images/project2.jpg', tags: ['Web App', 'Education'] },
//     { name: 'Inventory API', description: 'Node.js microservices for retail', img: '/images/project3.jpg', tags: ['API', 'Node.js'] }
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* 🔝 Hero Section */}
//       <section className="relative h-screen max-h-[800px] overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-indigo-700/90 z-10"></div>
        
//         {/* Carousel */}
//         <div className="absolute inset-0 flex transition-transform duration-1000 ease-in-out" 
//              style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
//           {images.map((img, index) => (
//             <div key={index} className="w-full h-full flex-shrink-0">
//               <img src={img} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
//             </div>
//           ))}
//         </div>
        
//         <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
//           <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
//             We Engineer <span className="text-blue-200">MERN Solutions</span> for the Future
//           </h1>
//           <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl">
//             Software Development + IT Training <span className="bg-white/20 px-2 py-1 rounded-md">Coming Soon</span>
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4">
//             <button className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
//               Get Started <FaArrowRight />
//             </button>
//             <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
//               Explore Training <FaArrowRight />
//             </button>
//           </div>
//         </div>
        
//         {/* Carousel controls */}
//         <button 
//           onClick={() => setCurrentSlide(prev => (prev === 0 ? images.length - 1 : prev - 1))}
//           className="absolute left-4 top-1/2 z-20 bg-white/30 hover:bg-white/50 p-3 rounded-full text-white transition-all"
//         >
//           <FaArrowLeft />
//         </button>
//         <button 
//           onClick={() => setCurrentSlide(prev => (prev === images.length - 1 ? 0 : prev + 1))}
//           className="absolute right-4 top-1/2 z-20 bg-white/30 hover:bg-white/50 p-3 rounded-full text-white transition-all"
//         >
//           <FaArrowRight />
//         </button>
        
//         <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-2">
//           {images.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentSlide(index)}
//               className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-white w-6' : 'bg-white/50'}`}
//               aria-label={`Go to slide ${index + 1}`}
//             />
//           ))}
//         </div>
//       </section>

//       {/* 💻 Our Services */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
//         <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
//           Our <span className="text-blue-600">MERN</span> Expertise
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {services.map((service, index) => (
//             <div 
//               key={index}
//               className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-300 group"
//             >
//               <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
//                 {service.icon}
//               </div>
//               <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.name}</h3>
//               <p className="text-gray-600">{service.description}</p>
//               <div className="mt-4 h-1 w-0 bg-blue-500 group-hover:w-full transition-all duration-500"></div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 📢 IT Training */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-indigo-50">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
//             IT Training <span className="text-blue-600">— Launching Soon</span>
//           </h2>
//           <p className="text-xl text-gray-600 mb-8">
//             Master MERN stack with hands-on real-world training including security modules
//           </p>
          
//           <div className="relative rounded-xl overflow-hidden shadow-lg max-w-2xl mx-auto mb-8">
//             <img 
//               src="/images/tech3.jpg" 
//               alt="IT Training Coming Soon" 
//               className="w-full h-auto object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-8">
//               <span className="text-white text-2xl font-bold bg-blue-600/90 px-6 py-2 rounded-full animate-pulse">
//                 Coming Soon
//               </span>
//             </div>
//           </div>
          
//           <div className="grid sm:grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
//             <div className="bg-white p-4 rounded-lg shadow">
//               <h4 className="font-semibold text-blue-600">React Bootcamp</h4>
//               <p className="text-sm text-gray-600">4-week intensive</p>
//             </div>
//             <div className="bg-white p-4 rounded-lg shadow">
//               <h4 className="font-semibold text-blue-600">Node.js Mastery</h4>
//               <p className="text-sm text-gray-600">Advanced backend</p>
//             </div>
//             <div className="bg-white p-4 rounded-lg shadow">
//               <h4 className="font-semibold text-blue-600">MongoDB + Security</h4>
//               <p className="text-sm text-gray-600">Data protection</p>
//             </div>
//           </div>
          
//           <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto">
//             Stay Updated <FaArrowRight />
//           </button>
//         </div>
//       </section>

//       {/* 🏆 Why Choose Us */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
//         <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
//           Why <span className="text-blue-600">Choose Us</span>
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {features.map((feature, index) => (
//             <div 
//               key={index}
//               className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-t-4 border-blue-500 text-center"
//             >
//               {feature.icon}
//               <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
//               <p className="text-gray-600">{feature.description}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 🎥 Video Section */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50">
//         <div className="flex flex-col lg:flex-row gap-12 items-center">
//           <div className="lg:w-1/2">
//             <div className="relative rounded-xl overflow-hidden shadow-xl aspect-video">
//               <img src="/images/tech2.jpg" alt="Video thumbnail" className="w-full h-full object-cover" />
//               <button className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-all">
//                 <div className="bg-blue-600 hover:bg-blue-700 rounded-full p-4 text-white">
//                   <FaPlay className="text-2xl" />
//                 </div>
//               </button>
//             </div>
//           </div>
//           <div className="lg:w-1/2">
//             <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
//               Meet Our <span className="text-blue-600">Team</span>
//             </h2>
//             <p className="text-lg text-gray-600 mb-6">
//               See how we build secure, scalable MERN applications from concept to deployment.
//             </p>
//             <ul className="space-y-3 mb-8">
//               <li className="flex items-start">
//                 <span className="text-green-500 mr-2 mt-1">✓</span>
//                 <span className="text-gray-700">Behind-the-scenes development process</span>
//               </li>
//               <li className="flex items-start">
//                 <span className="text-green-500 mr-2 mt-1">✓</span>
//                 <span className="text-gray-700">Security testing methodology</span>
//               </li>
//               <li className="flex items-start">
//                 <span className="text-green-500 mr-2 mt-1">✓</span>
//                 <span className="text-gray-700">Client success stories</span>
//               </li>
//             </ul>
//             <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
//               Watch More Videos
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* 📊 Stats Section */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
//         <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
//           Our <span className="text-blue-200">Impact</span>
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
//           <div className="text-center">
//             <div className="text-5xl font-bold mb-2">{stats.projects}+</div>
//             <div className="text-xl">Projects Delivered</div>
//           </div>
//           <div className="text-center">
//             <div className="text-5xl font-bold mb-2">{stats.experience}+</div>
//             <div className="text-xl">Years Experience</div>
//           </div>
//           <div className="text-center">
//             <div className="text-5xl font-bold mb-2">{stats.students}+</div>
//             <div className="text-xl">Students Mentored</div>
//           </div>
//           <div className="text-center">
//             <div className="text-5xl font-bold mb-2">{stats.satisfaction}%</div>
//             <div className="text-xl">Client Satisfaction</div>
//           </div>
//         </div>
//       </section>

//       {/* 📰 Blog Preview */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
//         <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
//           Latest <span className="text-blue-600">Insights</span>
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {blogPosts.map((post, index) => (
//             <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all">
//               <img src={post.img} alt={post.title} className="w-full h-48 object-cover" />
//               <div className="p-6">
//                 <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
//                 <p className="text-gray-600 mb-4">{post.excerpt}</p>
//                 <a href="#" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2">
//                   Read More <FaArrowRight />
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//         <div className="text-center mt-8">
//           <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
//             View All Articles
//           </button>
//         </div>
//       </section>

//       {/* 🧑‍💻 About Us */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
//             Our <span className="text-blue-600">Story</span>
//           </h2>
//           <p className="text-xl text-gray-600 mb-8">
//             Founded in 2015, WakeUpIT Technologies started as a small team of full-stack developers passionate about building secure, scalable web applications. Today, we've grown into a premier MERN stack development and training company, helping businesses and aspiring developers succeed in the digital world.
//           </p>
//           <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
//             Read About Our Journey
//           </button>
//         </div>
//       </section>

//       {/* 👨‍🏫 Meet the Team */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
//         <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
//           Our <span className="text-blue-600">MERN Experts</span>
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {team.map((member, index) => (
//             <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden text-center hover:shadow-lg transition-all">
//               <img src={member.img} alt={member.name} className="w-full h-64 object-cover" />
//               <div className="p-6">
//                 <h3 className="text-xl font-semibold">{member.name}</h3>
//                 <p className="text-blue-600 mb-2">{member.role}</p>
//                 <p className="text-gray-600">{member.bio}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 🧩 Featured Projects */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800 text-white">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
//             Our <span className="text-blue-400">Work</span>
//           </h2>
//           <div className="flex justify-center mb-8">
//             <div className="inline-flex rounded-md shadow-sm">
//               <button className="px-4 py-2 bg-blue-600 text-white rounded-l-lg">All</button>
//               <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600">Web App</button>
//               <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600">API</button>
//               <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-r-lg">Security</button>
//             </div>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {projects.map((project, index) => (
//               <div key={index} className="bg-gray-700 rounded-xl overflow-hidden hover:shadow-xl transition-all">
//                 <img src={project.img} alt={project.name} className="w-full h-48 object-cover" />
//                 <div className="p-6">
//                   <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
//                   <p className="text-gray-300 mb-4">{project.description}</p>
//                   <div className="flex flex-wrap gap-2">
//                     {project.tags.map((tag, i) => (
//                       <span key={i} className="bg-gray-600 text-white text-xs px-3 py-1 rounded-full">
//                         {tag}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div className="text-center mt-8">
//             <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
//               View Full Portfolio
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* 💬 Testimonials */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
//         <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
//           What Our <span className="text-blue-600">Clients Say</span>
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {testimonials.map((testimonial, index) => (
//             <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
//               <div className="flex items-center mb-4">
//                 <img src={testimonial.img} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover mr-4" />
//                 <div>
//                   <h4 className="font-semibold">{testimonial.name}</h4>
//                   <p className="text-gray-600 text-sm">{testimonial.company}</p>
//                 </div>
//               </div>
//               <p className="text-gray-700 italic">"{testimonial.quote}"</p>
//               <div className="flex mt-4 text-yellow-400">
//                 <FaStar />
//                 <FaStar />
//                 <FaStar />
//                 <FaStar />
//                 <FaStar />
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 📞 Final CTA */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-3xl sm:text-4xl font-bold mb-6">
//             Let's Build Something <span className="text-blue-200">Amazing</span> Together
//           </h2>
//           <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
//             Whether you need a custom web application or want to train your team, we're ready to help.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
//               Contact Us
//             </button>
//             <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
//               Get a Free Quote
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* 📍 Footer */}
//       <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
//           <div className="md:col-span-2">
//             <h3 className="text-2xl font-bold mb-4">WakeUpIT Technologies</h3>
//             <p className="text-gray-400 mb-4">
//               Building secure, robust MERN stack applications with a focus on web security and performance.
//             </p>
//           </div>
//           <div>
//             <h4 className="text-lg font-semibold mb-4">Services</h4>
//             <ul className="space-y-2">
//               <li><a href="#" className="text-gray-400 hover:text-white transition">Web Development</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white transition">Security Audits</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white transition">API Development</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white transition">Training</a></li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="text-lg font-semibold mb-4">Contact</h4>
//             <ul className="space-y-2">
//               <li className="text-gray-400">info@wakeupit.example</li>
//               <li className="text-gray-400">9762726211</li>
//               <li className="text-gray-400">11 Security Ave, Gaighat City</li>
//             </ul>
//           </div>
//         </div>
//         <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-800 text-center text-gray-500">
//           <p>© {new Date().getFullYear()} WakeUpIT Technologies. All rights reserved. Building secure software for a safer web.</p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Home;



























































































// import { useState, useEffect, useMemo } from 'react'
// import { useLocation } from 'react-router-dom'
// import Footer from '../components/Footer';

// export default function Home() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [breakingNews, setBreakingNews] = useState([]);
//   const [currentTeacher, setCurrentTeacher] = useState(null);

//   // Get category from URL if on news page
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const activeTab = location.pathname === '/news' ? queryParams.get('category') || 'all' : 'all';

//   // Sample data with enhanced fields
//   const featuredNews = [
//     {
//       id: 1,
//       title: "School Wins Regional Science Fair with Innovative Solar Project",
//       summary: "Our team's groundbreaking solar energy solution impressed judges and won first place at the competition.",
//       content: "The team, led by science teacher Mr. Sharma, developed a portable solar-powered water purification system that can provide clean drinking water in disaster areas. The project competed against 35 other schools in the regional finals...",
//       author: "Priya Patel",
//       date: "May 15, 2023",
//       category: "Science",
//       image: "/images/science-fair.jpg",
//       authorImage: "/images/reporter1.jpg",
//       views: 245,
//       isBreaking: true,
//       publishedAt: new Date('2023-05-15T09:00:00'),
//       expiresAt: new Date('2023-05-16T09:00:00')
//     },
//     {
//       id: 2,
//       title: "New STEM Lab Opens with Cutting-Edge Technology",
//       summary: "State-of-the-art facility will transform science education at our school",
//       content: "The new STEM lab features 3D printers, robotics equipment, and virtual reality stations...",
//       author: "Rahul Verma",
//       date: "May 18, 2023",
//       category: "Academics",
//       image: "/images/stem-lab.jpg",
//       authorImage: "/images/reporter2.jpg",
//       views: 189,
//       isBreaking: false,
//       publishedAt: new Date('2023-05-18T10:00:00'),
//       expiresAt: new Date('2023-05-19T10:00:00')
//     },
//     {
//       id: 3,
//       title: "Basketball Team Wins Championship in Overtime Thriller",
//       summary: "Varsity squad finishes undefeated season with dramatic victory",
//       content: "In a game that will be remembered for years, our basketball team clinched the championship...",
//       author: "Ananya Singh",
//       date: "May 20, 2023",
//       category: "Sports",
//       image: "/images/basketball-team.jpg",
//       authorImage: "/images/reporter3.jpg",
//       views: 312,
//       isBreaking: true,
//       publishedAt: new Date('2023-05-20T18:00:00'),
//       expiresAt: new Date('2023-05-21T18:00:00')
//     }
//   ];

//   const news = {
//     academics: [
//       { 
//         id: 4,
//         title: "New STEM Lab Opens", 
//         summary: "State-of-the-art facility will enhance science education", 
//         date: "May 10, 2023", 
//         image: "/images/stem-lab.jpg",
//         views: 120,
//         publishedAt: new Date('2023-05-10T08:00:00'),
//         expiresAt: new Date('2023-05-11T08:00:00')
//       },
//       { 
//         id: 5,
//         title: "Debate Team Advances", 
//         summary: "Students qualify for national championships", 
//         date: "May 5, 2023", 
//         image: "/images/debate-team.jpg",
//         views: 95,
//         publishedAt: new Date('2023-05-05T14:00:00'),
//         expiresAt: new Date('2023-05-06T14:00:00')
//       }
//     ],
//     sports: [
//       { 
//         id: 6,
//         title: "Basketball Team Wins Championship", 
//         summary: "Varsity squad finishes undefeated season", 
//         date: "May 12, 2023", 
//         image: "/images/basketball-team.jpg",
//         views: 210,
//         publishedAt: new Date('2023-05-12T20:00:00'),
//         expiresAt: new Date('2023-05-13T20:00:00')
//       },
//       { 
//         id: 7,
//         title: "Swim Team Breaks Records", 
//         summary: "Three school records fall at regional meet", 
//         date: "May 8, 2023", 
//         image: "/images/swim-team.jpg",
//         views: 87,
//         publishedAt: new Date('2023-05-08T16:00:00'),
//         expiresAt: new Date('2023-05-09T16:00:00')
//       }
//     ],
//     events: [
//       { 
//         id: 8,
//         title: "Spring Music Concert", 
//         summary: "Annual showcase of student talent", 
//         date: "May 20, 2023", 
//         time: "7:00 PM", 
//         location: "School Auditorium", 
//         day: "20", 
//         month: "May",
//         views: 65,
//         publishedAt: new Date('2023-05-01T09:00:00'),
//         expiresAt: new Date('2023-05-21T23:59:59')
//       },
//       { 
//         id: 9,
//         title: "Career Day", 
//         summary: "Professionals from various fields to speak", 
//         date: "May 25, 2023", 
//         time: "9:00 AM", 
//         location: "Gymnasium", 
//         day: "25", 
//         month: "May",
//         views: 78,
//         publishedAt: new Date('2023-05-02T09:00:00'),
//         expiresAt: new Date('2023-05-26T23:59:59')
//       }
//     ]
//   };

//   const events = [
//     { 
//       id: 10,
//       title: "Spring Music Concert", 
//       description: "Featuring orchestra, band, and choir performances", 
//       date: "May 20, 2023", 
//       time: "7:00 PM", 
//       location: "School Auditorium", 
//       day: "20", 
//       month: "May",
//       eventDate: new Date('2023-05-20T19:00:00')
//     },
//     { 
//       id: 11,
//       title: "Career Day", 
//       description: "Meet professionals from various industries", 
//       date: "May 25, 2023", 
//       time: "9:00 AM - 2:00 PM", 
//       location: "Gymnasium", 
//       day: "25", 
//       month: "May",
//       eventDate: new Date('2023-05-25T09:00:00')
//     },
//     { 
//       id: 12,
//       title: "Final Exams Begin", 
//       description: "All grades", 
//       date: "June 5, 2023", 
//       time: "8:30 AM", 
//       location: "Classrooms", 
//       day: "5", 
//       month: "Jun",
//       eventDate: new Date('2023-06-05T08:30:00')
//     },
//     { 
//       id: 13,
//       title: "School Picnic", 
//       description: "Annual end-of-year celebration", 
//       date: "June 15, 2023", 
//       time: "10:00 AM - 3:00 PM", 
//       location: "City Park", 
//       day: "15", 
//       month: "Jun",
//       eventDate: new Date('2023-06-15T10:00:00')
//     }
//   ];

//   const achievements = [
//     "Rahul Verma selected for National Mathematics Olympiad",
//     "Ananya Singh's artwork displayed at city art gallery",
//     "Robotics team qualifies for international competition",
//     "3 students receive perfect SAT scores"
//   ];

//   const teachers = [
//     {
//       id: 1,
//       name: "Mr. Sharma",
//       subject: "Physics",
//       bio: "With 15 years of teaching experience, Mr. Sharma specializes in making complex physics concepts accessible to all students.",
//       image: "/images/teacher1.jpg",
//       quote: "Physics is not just about formulas, it's about understanding the universe."
//     },
//     {
//       id: 2,
//       name: "Ms. Kapoor",
//       subject: "Literature",
//       bio: "Ms. Kapoor has published two novels and brings her passion for storytelling to the classroom.",
//       image: "/images/teacher2.jpg",
//       quote: "Every student has a story worth telling."
//     },
//     {
//       id: 3,
//       name: "Mr. Gupta",
//       subject: "Mathematics",
//       bio: "Former engineer who brings real-world applications to math problems.",
//       image: "/images/teacher3.jpg",
//       quote: "Math is the language of the universe - let's learn to speak it fluently."
//     }
//   ];

//   // Combine all articles
//   const allArticles = [
//     ...featuredNews,
//     ...news.academics.map(a => ({...a, category: 'academics'})),
//     ...news.sports.map(a => ({...a, category: 'sports'})),
//     ...news.events.map(a => ({...a, category: 'events'}))
//   ];

//   // Filter articles based on search and active tab
//   const filteredArticles = useMemo(() => {
//     return allArticles.filter(article => {
//       const matchesCategory = activeTab === 'all' || article.category === activeTab;
//       const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
//                           article.summary.toLowerCase().includes(searchQuery.toLowerCase());
//       return matchesCategory && matchesSearch;
//     }).sort((a, b) => b.publishedAt - a.publishedAt); // Sort by newest first
//   }, [allArticles, activeTab, searchQuery]);

//   // Get latest 3-5 articles
//   const latestArticles = useMemo(() => {
//     return [...allArticles]
//       .sort((a, b) => b.publishedAt - a.publishedAt)
//       .slice(0, 5);
//   }, [allArticles]);

//   // Get most popular articles (by views)
//   const popularArticles = useMemo(() => {
//     return [...allArticles]
//       .sort((a, b) => b.views - a.views)
//       .slice(0, 5);
//   }, [allArticles]);

//   // Get upcoming events (next 3)
//   const upcomingEvents = useMemo(() => {
//     const now = new Date();
//     return [...events]
//       .filter(event => event.eventDate > now)
//       .sort((a, b) => a.eventDate - b.eventDate)
//       .slice(0, 3);
//   }, [events]);

//   // Get breaking news (not expired)
//   const activeBreakingNews = useMemo(() => {
//     const now = new Date();
//     return allArticles.filter(article => 
//       article.isBreaking && article.expiresAt > now
//     );
//   }, [allArticles]);

//   // Auto-rotate hero banner
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide(prev => (prev + 1) % featuredNews.length);
//     }, 5000); // Rotate every 5 seconds

//     return () => clearInterval(interval);
//   }, [featuredNews.length]);

//   // Auto-update teacher spotlight daily
//   useEffect(() => {
//     const updateTeacher = () => {
//       const today = new Date().getDate();
//       const teacherIndex = today % teachers.length;
//       setCurrentTeacher(teachers[teacherIndex]);
//     };

//     updateTeacher();
//     const interval = setInterval(updateTeacher, 86400000); // Update daily

//     return () => clearInterval(interval);
//   }, [teachers]);

//   // Auto-update breaking news ticker
//   useEffect(() => {
//     const updateBreakingNews = () => {
//       const now = new Date();
//       const activeNews = allArticles.filter(article => 
//         article.isBreaking && article.expiresAt > now
//       );
//       setBreakingNews(activeNews);
//     };

//     updateBreakingNews();
//     const interval = setInterval(updateBreakingNews, 3600000); // Check hourly

//     return () => clearInterval(interval);
//   }, [allArticles]);

//   // Truncate text to 100 characters
//   const truncateText = (text, length = 100) => {
//     return text.length > length ? text.substring(0, length) + '...' : text;
//   };

//   return (
//     <>
//       <div className="min-h-screen bg-gray-50">
//         {/* Header */}
//         <header className="bg-indigo-900 text-white shadow-lg mt-2">
//           <div className="container mx-auto px-4 py-6">
//             <div className="flex flex-col md:flex-row justify-between items-center">
//               <div className="mb-4 md:mb-0 text-center md:text-left">
//                 <h1 className="text-3xl font-bold">Puspanjali Post</h1>
//                 <p className="text-indigo-200">The Voice of Our School Community</p>
//               </div>
//               <div className="w-full md:w-auto">
//                 <div className="relative max-w-md mx-auto md:mx-0">
//                   <input
//                     type="text"
//                     placeholder="Search articles..."
//                     className="w-full px-4 py-2 rounded-full border border-white shadow-md bg-transparent text-white focus:outline-none"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                   />
//                   <button className="absolute right-3 top-2 text-white">
//                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Breaking News Ticker */}
//         {activeBreakingNews.length > 0 && (
//           <div className="bg-red-600 text-white py-2 px-4">
//             <div className="container mx-auto">
//               <div className="flex items-center">
//                 <span className="font-bold mr-3 whitespace-nowrap">BREAKING:</span>
//                 <div className="overflow-hidden">
//                   <div className="animate-marquee whitespace-nowrap">
//                     {activeBreakingNews.map((news, index) => (
//                       <span key={news.id} className="mr-8">
//                         {news.title} • 
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         <main className="container mx-auto px-4 py-8">
//           {/* Hero Banner with Auto-Rotating Featured Stories */}
//           <section className="mb-12">
//             <div className="relative bg-white rounded-xl shadow-lg overflow-hidden">
//               <div className="relative h-96 w-full">
//                 {featuredNews.map((story, index) => (
//                   <div 
//                     key={story.id}
//                     className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
//                   >
//                     <div className="md:flex h-full">
//                       <div className="md:w-1/2 h-full flex items-center justify-center overflow-hidden relative">
//                         <img 
//                           src={story.image} 
//                           alt={story.title} 
//                           className="w-full h-full object-cover"
//                         />
//                         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
//                           <h2 className="text-2xl font-bold text-white">
//                             {story.isBreaking && (
//                               <span className="bg-red-600 text-white text-sm px-2 py-1 rounded mr-2">
//                                 BREAKING
//                               </span>
//                             )}
//                             Featured Story
//                           </h2>
//                         </div>
//                       </div>
//                       <div className="p-8 md:w-1/2">
//                         <div className="flex items-center mb-4">
//                           <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
//                             {story.category}
//                           </span>
//                           <span className="ml-3 text-sm text-gray-500">{story.date}</span>
//                           <span className="ml-auto text-sm text-gray-500">
//                             {story.views} views
//                           </span>
//                         </div>
//                         <h3 className="text-2xl font-bold mb-3 text-gray-800">{story.title}</h3>
//                         <p className="text-gray-600 italic mb-4">{story.summary}</p>
//                         <p className="mb-6 text-gray-700 leading-relaxed">{truncateText(story.content)}</p>
//                         <div className="flex items-center">
//                           <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 overflow-hidden">
//                             <img src={story.authorImage} alt={story.author} className="w-full h-full object-cover" />
//                           </div>
//                           <div>
//                             <p className="text-sm font-medium text-gray-900">By {story.author}</p>
//                             <p className="text-xs text-gray-500">Staff Writer</p>
//                           </div>
//                           <button className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//                             Read Full Story
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//               <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
//                 {featuredNews.map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setCurrentSlide(index)}
//                     className={`w-3 h-3 rounded-full ${index === currentSlide ? 'bg-indigo-600' : 'bg-gray-300'}`}
//                     aria-label={`Go to slide ${index + 1}`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </section>

//           {/* Latest Articles */}
//           <section className="mb-12">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">
//                 Latest News
//               </h2>
//               <div className="flex items-center">
//                 <span className="text-sm text-gray-500 mr-2">Sort by:</span>
//                 <select className="bg-white border border-gray-300 rounded px-3 py-1 text-sm">
//                   <option>Newest</option>
//                   <option>Oldest</option>
//                   <option>Most Popular</option>
//                 </select>
//               </div>
//             </div>

//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {latestArticles.map((article) => (
//                 <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
//                   <div className="h-48 bg-gray-200 overflow-hidden">
//                     <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
//                   </div>
//                   <div className="p-5">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className={`text-xs font-semibold px-2 py-1 rounded ${
//                         article.category === 'academics' ? 'bg-blue-100 text-blue-800' :
//                         article.category === 'sports' ? 'bg-green-100 text-green-800' :
//                         'bg-purple-100 text-purple-800'
//                       }`}>
//                         {article.category}
//                       </span>
//                       <span className="text-xs text-gray-500">{article.date}</span>
//                     </div>
//                     <h3 className="text-xl font-bold mb-2 text-gray-800">{article.title}</h3>
//                     <p className="text-sm text-gray-600 mb-4">{truncateText(article.summary)}</p>
//                     <div className="flex justify-between items-center">
//                       <span className="text-xs text-gray-500">{article.views} views</span>
//                       <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center">
//                         Read more <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-8 flex justify-center">
//               <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//                 View All Articles
//               </button>
//             </div>
//           </section>

//           {/* Student Life Section */}
//           <section className="mb-12 grid md:grid-cols-3 gap-8">
//             {/* Upcoming Events */}
//             <div className="md:col-span-1">
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                     </svg>
//                     Upcoming Events
//                   </h3>
//                 </div>
//                 <div className="p-5">
//                   {upcomingEvents.map((event) => (
//                     <div key={event.id} className="mb-5 pb-5 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                       <div className="flex items-start">
//                         <div className="bg-orange-100 text-orange-800 rounded-lg p-2 mr-3 text-center min-w-[50px]">
//                           <div className="font-bold text-lg">{event.day}</div>
//                           <div className="text-xs uppercase">{event.month}</div>
//                         </div>
//                         <div>
//                           <h4 className="font-bold mb-1 text-gray-800">{event.title}</h4>
//                           <p className="text-sm text-gray-600 mb-2">{event.time} • {event.location}</p>
//                           <p className="text-xs text-gray-500">{truncateText(event.description, 60)}</p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                   <button className="w-full mt-4 bg-orange-100 text-orange-700 py-2 rounded-lg font-medium hover:bg-orange-200 transition-colors">
//                     View All Events
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Teacher Spotlight */}
//             <div className="md:col-span-1">
//               <div className="bg-white rounded-xl shadow-md overflow-hidden h-full">
//                 <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                     </svg>
//                     Teacher Spotlight
//                   </h3>
//                 </div>
//                 {currentTeacher && (
//                   <div className="p-5 h-full flex flex-col">
//                     <div className="flex flex-col items-center mb-4">
//                       <div className="w-24 h-24 rounded-full bg-gray-200 mb-3 overflow-hidden border-4 border-purple-100">
//                         <img src={currentTeacher.image} alt={currentTeacher.name} className="w-full h-full object-cover" />
//                       </div>
//                       <h4 className="text-xl font-bold text-gray-800">{currentTeacher.name}</h4>
//                       <p className="text-purple-600 font-medium">{currentTeacher.subject}</p>
//                     </div>
//                     <blockquote className="italic text-gray-700 mb-4 px-2">
//                       "{currentTeacher.quote}"
//                     </blockquote>
//                     <p className="text-gray-600 text-sm mb-4">{truncateText(currentTeacher.bio, 150)}</p>
//                     <button className="mt-auto w-full bg-purple-100 text-purple-700 py-2 rounded-lg font-medium hover:bg-purple-200 transition-colors">
//                       Read Full Profile
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Most Popular Articles */}
//             <div className="md:col-span-1">
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
//                     </svg>
//                     Most Popular
//                   </h3>
//                 </div>
//                 <div className="p-5">
//                   <div className="space-y-4">
//                     {popularArticles.map((article, index) => (
//                       <div key={article.id} className="flex items-start p-3 bg-blue-50 rounded-lg">
//                         <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
//                           {index + 1}
//                         </div>
//                         <div>
//                           <h4 className="text-gray-800 font-medium">{article.title}</h4>
//                           <div className="flex justify-between items-center mt-1">
//                             <span className="text-xs text-gray-500">{article.category}</span>
//                             <span className="text-xs text-gray-500">{article.views} views</span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                   <button className="w-full mt-4 bg-blue-100 text-blue-700 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors">
//                     View All Popular Articles
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Photo Gallery */}
//           <section className="mb-12">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">Photo Gallery</h2>
//               <button className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
//                 View All Photos <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               {[1,2,3,4,5,6,7,8].map(i => (
//                 <div key={i} className="relative group aspect-square rounded-xl overflow-hidden shadow-md">
//                   <img 
//                     src={`/images/gallery-${i}.jpg`} 
//                     alt={`Gallery item ${i}`}
//                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//                     <button className="bg-white/90 text-gray-800 p-2 rounded-full hover:bg-white transition-colors">
//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </section>

//           {/* Newsletter Signup */}
//           <section className="mb-12">
//             <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-xl p-8 text-white">
//               <div className="md:flex items-center">
//                 <div className="md:w-2/3 mb-6 md:mb-0">
//                   <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
//                   <p className="text-indigo-100">Subscribe to our monthly newsletter to get the latest school news, events, and achievements delivered to your inbox.</p>
//                 </div>
//                 <div className="md:w-1/3">
//                   <form className="flex">
//                     <input 
//                       type="email" 
//                       placeholder="Your email" 
//                       className="px-4 py-3 rounded-l-lg w-full text-gray-800 focus:outline-none"
//                     />
//                     <button 
//                       type="submit" 
//                       className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-r-lg font-medium transition-colors"
//                     >
//                       Subscribe
//                     </button>
//                   </form>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </main>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </>
//   );
// }










































// import { useState, useEffect, useMemo } from 'react'
// import { useLocation } from 'react-router-dom'
// import Footer from '../components/Footer';

// export default function Home() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [breakingNews, setBreakingNews] = useState([]);
//   const [currentTeacher, setCurrentTeacher] = useState(null);

//   // Get category from URL if on news page
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const activeTab = location.pathname === '/news' ? queryParams.get('category') || 'all' : 'all';

//   // Sample data with enhanced fields
//   const featuredNews = [
//     {
//       id: 1,
//       title: "School Wins Regional Science Fair with Innovative Solar Project",
//       summary: "Our team's groundbreaking solar energy solution impressed judges and won first place at the competition.",
//       content: "The team, led by science teacher Mr. Sharma, developed a portable solar-powered water purification system that can provide clean drinking water in disaster areas. The project competed against 35 other schools in the regional finals...",
//       author: "Priya Patel",
//       date: "May 15, 2023",
//       category: "Science",
//       image: "/images/science-fair.jpg",
//       authorImage: "/images/reporter1.jpg",
//       views: 245,
//       isBreaking: true,
//       publishedAt: new Date('2023-05-15T09:00:00'),
//       expiresAt: new Date('2023-05-16T09:00:00')
//     },
//     {
//       id: 2,
//       title: "New STEM Lab Opens with Cutting-Edge Technology",
//       summary: "State-of-the-art facility will transform science education at our school",
//       content: "The new STEM lab features 3D printers, robotics equipment, and virtual reality stations...",
//       author: "Rahul Verma",
//       date: "May 18, 2023",
//       category: "Academics",
//       image: "/images/stem-lab.jpg",
//       authorImage: "/images/reporter2.jpg",
//       views: 189,
//       isBreaking: false,
//       publishedAt: new Date('2023-05-18T10:00:00'),
//       expiresAt: new Date('2023-05-19T10:00:00')
//     },
//     {
//       id: 3,
//       title: "Basketball Team Wins Championship in Overtime Thriller",
//       summary: "Varsity squad finishes undefeated season with dramatic victory",
//       content: "In a game that will be remembered for years, our basketball team clinched the championship...",
//       author: "Ananya Singh",
//       date: "May 20, 2023",
//       category: "Sports",
//       image: "/images/basketball-team.jpg",
//       authorImage: "/images/reporter3.jpg",
//       views: 312,
//       isBreaking: true,
//       publishedAt: new Date('2023-05-20T18:00:00'),
//       expiresAt: new Date('2023-05-21T18:00:00')
//     }
//   ];

//   const news = {
//     academics: [
//       { 
//         id: 4,
//         title: "New STEM Lab Opens", 
//         summary: "State-of-the-art facility will enhance science education", 
//         date: "May 10, 2023", 
//         image: "/images/stem-lab.jpg",
//         views: 120,
//         publishedAt: new Date('2023-05-10T08:00:00'),
//         expiresAt: new Date('2023-05-11T08:00:00')
//       },
//       { 
//         id: 5,
//         title: "Debate Team Advances", 
//         summary: "Students qualify for national championships", 
//         date: "May 5, 2023", 
//         image: "/images/debate-team.jpg",
//         views: 95,
//         publishedAt: new Date('2023-05-05T14:00:00'),
//         expiresAt: new Date('2023-05-06T14:00:00')
//       }
//     ],
//     sports: [
//       { 
//         id: 6,
//         title: "Basketball Team Wins Championship", 
//         summary: "Varsity squad finishes undefeated season", 
//         date: "May 12, 2023", 
//         image: "/images/basketball-team.jpg",
//         views: 210,
//         publishedAt: new Date('2023-05-12T20:00:00'),
//         expiresAt: new Date('2023-05-13T20:00:00')
//       },
//       { 
//         id: 7,
//         title: "Swim Team Breaks Records", 
//         summary: "Three school records fall at regional meet", 
//         date: "May 8, 2023", 
//         image: "/images/swim-team.jpg",
//         views: 87,
//         publishedAt: new Date('2023-05-08T16:00:00'),
//         expiresAt: new Date('2023-05-09T16:00:00')
//       }
//     ],
//     events: [
//       { 
//         id: 8,
//         title: "Spring Music Concert", 
//         summary: "Annual showcase of student talent", 
//         date: "May 20, 2023", 
//         time: "7:00 PM", 
//         location: "School Auditorium", 
//         day: "20", 
//         month: "May",
//         views: 65,
//         publishedAt: new Date('2023-05-01T09:00:00'),
//         expiresAt: new Date('2023-05-21T23:59:59')
//       },
//       { 
//         id: 9,
//         title: "Career Day", 
//         summary: "Professionals from various fields to speak", 
//         date: "May 25, 2023", 
//         time: "9:00 AM", 
//         location: "Gymnasium", 
//         day: "25", 
//         month: "May",
//         views: 78,
//         publishedAt: new Date('2023-05-02T09:00:00'),
//         expiresAt: new Date('2023-05-26T23:59:59')
//       }
//     ]
//   };

//   const events = [
//     { 
//       id: 10,
//       title: "Spring Music Concert", 
//       description: "Featuring orchestra, band, and choir performances", 
//       date: "May 20, 2023", 
//       time: "7:00 PM", 
//       location: "School Auditorium", 
//       day: "20", 
//       month: "May",
//       eventDate: new Date('2023-05-20T19:00:00')
//     },
//     { 
//       id: 11,
//       title: "Career Day", 
//       description: "Meet professionals from various industries", 
//       date: "May 25, 2023", 
//       time: "9:00 AM - 2:00 PM", 
//       location: "Gymnasium", 
//       day: "25", 
//       month: "May",
//       eventDate: new Date('2023-05-25T09:00:00')
//     },
//     { 
//       id: 12,
//       title: "Final Exams Begin", 
//       description: "All grades", 
//       date: "June 5, 2023", 
//       time: "8:30 AM", 
//       location: "Classrooms", 
//       day: "5", 
//       month: "Jun",
//       eventDate: new Date('2023-06-05T08:30:00')
//     },
//     { 
//       id: 13,
//       title: "School Picnic", 
//       description: "Annual end-of-year celebration", 
//       date: "June 15, 2023", 
//       time: "10:00 AM - 3:00 PM", 
//       location: "City Park", 
//       day: "15", 
//       month: "Jun",
//       eventDate: new Date('2023-06-15T10:00:00')
//     }
//   ];

//   const achievements = [
//     "Rahul Verma selected for National Mathematics Olympiad",
//     "Ananya Singh's artwork displayed at city art gallery",
//     "Robotics team qualifies for international competition",
//     "3 students receive perfect SAT scores"
//   ];

//   const teachers = [
//     {
//       id: 1,
//       name: "Mr. Sharma",
//       subject: "Physics",
//       bio: "With 15 years of teaching experience, Mr. Sharma specializes in making complex physics concepts accessible to all students.",
//       image: "/images/teacher1.jpg",
//       quote: "Physics is not just about formulas, it's about understanding the universe."
//     },
//     {
//       id: 2,
//       name: "Ms. Kapoor",
//       subject: "Literature",
//       bio: "Ms. Kapoor has published two novels and brings her passion for storytelling to the classroom.",
//       image: "/images/teacher2.jpg",
//       quote: "Every student has a story worth telling."
//     },
//     {
//       id: 3,
//       name: "Mr. Gupta",
//       subject: "Mathematics",
//       bio: "Former engineer who brings real-world applications to math problems.",
//       image: "/images/teacher3.jpg",
//       quote: "Math is the language of the universe - let's learn to speak it fluently."
//     }
//   ];

//   // Combine all articles
//   const allArticles = [
//     ...featuredNews,
//     ...news.academics.map(a => ({...a, category: 'academics'})),
//     ...news.sports.map(a => ({...a, category: 'sports'})),
//     ...news.events.map(a => ({...a, category: 'events'}))
//   ];

//   // Filter articles based on search and active tab
//   const filteredArticles = useMemo(() => {
//     return allArticles.filter(article => {
//       const matchesCategory = activeTab === 'all' || article.category === activeTab;
//       const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
//                           article.summary.toLowerCase().includes(searchQuery.toLowerCase());
//       return matchesCategory && matchesSearch;
//     }).sort((a, b) => b.publishedAt - a.publishedAt); // Sort by newest first
//   }, [allArticles, activeTab, searchQuery]);

//   // Get latest 3-5 articles
//   const latestArticles = useMemo(() => {
//     return [...allArticles]
//       .sort((a, b) => b.publishedAt - a.publishedAt)
//       .slice(0, 5);
//   }, [allArticles]);

//   // Get most popular articles (by views)
//   const popularArticles = useMemo(() => {
//     return [...allArticles]
//       .sort((a, b) => b.views - a.views)
//       .slice(0, 5);
//   }, [allArticles]);

//   // Get upcoming events (next 3)
//   const upcomingEvents = useMemo(() => {
//     const now = new Date();
//     return [...events]
//       .filter(event => event.eventDate > now)
//       .sort((a, b) => a.eventDate - b.eventDate)
//       .slice(0, 3);
//   }, [events]);

//   // Get breaking news (not expired)
//   const activeBreakingNews = useMemo(() => {
//     const now = new Date();
//     return allArticles.filter(article => 
//       article.isBreaking && article.expiresAt > now
//     );
//   }, [allArticles]);

//   // Auto-rotate hero banner
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide(prev => (prev + 1) % featuredNews.length);
//     }, 5000); // Rotate every 5 seconds

//     return () => clearInterval(interval);
//   }, [featuredNews.length]);

//   // Auto-update teacher spotlight daily
//   useEffect(() => {
//     const updateTeacher = () => {
//       const today = new Date().getDate();
//       const teacherIndex = today % teachers.length;
//       setCurrentTeacher(teachers[teacherIndex]);
//     };

//     updateTeacher();
//     const interval = setInterval(updateTeacher, 86400000); // Update daily

//     return () => clearInterval(interval);
//   }, [teachers]);

//   // Auto-update breaking news ticker
//   useEffect(() => {
//     const updateBreakingNews = () => {
//       const now = new Date();
//       const activeNews = allArticles.filter(article => 
//         article.isBreaking && article.expiresAt > now
//       );
//       setBreakingNews(activeNews);
//     };

//     updateBreakingNews();
//     const interval = setInterval(updateBreakingNews, 3600000); // Check hourly

//     return () => clearInterval(interval);
//   }, [allArticles]);

//   // Truncate text to 100 characters
//   const truncateText = (text, length = 100) => {
//     return text.length > length ? text.substring(0, length) + '...' : text;
//   };

//   return (
//     <>
//       <div className="min-h-screen bg-gray-50">
//         {/* Header */}
//         <header className="bg-indigo-900 text-white shadow-lg mt-2">
//           <div className="container mx-auto px-4 py-6">
//             <div className="flex flex-col md:flex-row justify-between items-center">
//               <div className="mb-4 md:mb-0 text-center md:text-left">
//                 <h1 className="text-3xl font-bold">Puspanjali Post</h1>
//                 <p className="text-indigo-200">The Voice of Our School Community</p>
//               </div>
//               <div className="w-full md:w-auto">
//                 <div className="relative max-w-md mx-auto md:mx-0">
//                   <input
//                     type="text"
//                     placeholder="Search articles..."
//                     className="w-full px-4 py-2 rounded-full border border-white shadow-md bg-transparent text-white focus:outline-none"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                   />
//                   <button className="absolute right-3 top-2 text-white">
//                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Breaking News Ticker */}
//         {activeBreakingNews.length > 0 && (
//           <div className="bg-red-600 text-white py-2 px-4">
//             <div className="container mx-auto">
//               <div className="flex items-center">
//                 <span className="font-bold mr-3 whitespace-nowrap">BREAKING:</span>
//                 <div className="overflow-hidden">
//                   <div className="animate-marquee whitespace-nowrap">
//                     {activeBreakingNews.map((news, index) => (
//                       <span key={news.id} className="mr-8">
//                         {news.title} • 
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         <main className="container mx-auto px-4 py-8">
//           {/* Hero Banner with Auto-Rotating Featured Stories */}
//           <section className="mb-12">
//             <div className="relative bg-white rounded-xl shadow-lg overflow-hidden">
//               <div className="relative h-96 w-full">
//                 {featuredNews.map((story, index) => (
//                   <div 
//                     key={story.id}
//                     className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
//                   >
//                     <div className="md:flex h-full">
//                       <div className="md:w-1/2 h-full flex items-center justify-center overflow-hidden relative">
//                         <img 
//                           src={story.image} 
//                           alt={story.title} 
//                           className="w-full h-full object-cover"
//                         />
//                         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
//                           <h2 className="text-2xl font-bold text-white">
//                             {story.isBreaking && (
//                               <span className="bg-red-600 text-white text-sm px-2 py-1 rounded mr-2">
//                                 BREAKING
//                               </span>
//                             )}
//                             Featured Story
//                           </h2>
//                         </div>
//                       </div>
//                       <div className="p-8 md:w-1/2">
//                         <div className="flex items-center mb-4">
//                           <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
//                             {story.category}
//                           </span>
//                           <span className="ml-3 text-sm text-gray-500">{story.date}</span>
//                           <span className="ml-auto text-sm text-gray-500">
//                             {story.views} views
//                           </span>
//                         </div>
//                         <h3 className="text-2xl font-bold mb-3 text-gray-800">{story.title}</h3>
//                         <p className="text-gray-600 italic mb-4">{story.summary}</p>
//                         <p className="mb-6 text-gray-700 leading-relaxed">{truncateText(story.content)}</p>
//                         <div className="flex items-center">
//                           <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 overflow-hidden">
//                             <img src={story.authorImage} alt={story.author} className="w-full h-full object-cover" />
//                           </div>
//                           <div>
//                             <p className="text-sm font-medium text-gray-900">By {story.author}</p>
//                             <p className="text-xs text-gray-500">Staff Writer</p>
//                           </div>
//                           <button className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//                             Read Full Story
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//               <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
//                 {featuredNews.map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setCurrentSlide(index)}
//                     className={`w-3 h-3 rounded-full ${index === currentSlide ? 'bg-indigo-600' : 'bg-gray-300'}`}
//                     aria-label={`Go to slide ${index + 1}`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </section>

//           {/* Latest Articles */}
//           <section className="mb-12">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">
//                 Latest News
//               </h2>
//               <div className="flex items-center">
//                 <span className="text-sm text-gray-500 mr-2">Sort by:</span>
//                 <select className="bg-white border border-gray-300 rounded px-3 py-1 text-sm">
//                   <option>Newest</option>
//                   <option>Oldest</option>
//                   <option>Most Popular</option>
//                 </select>
//               </div>
//             </div>

//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {latestArticles.map((article) => (
//                 <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
//                   <div className="h-48 bg-gray-200 overflow-hidden">
//                     <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
//                   </div>
//                   <div className="p-5">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className={`text-xs font-semibold px-2 py-1 rounded ${
//                         article.category === 'academics' ? 'bg-blue-100 text-blue-800' :
//                         article.category === 'sports' ? 'bg-green-100 text-green-800' :
//                         'bg-purple-100 text-purple-800'
//                       }`}>
//                         {article.category}
//                       </span>
//                       <span className="text-xs text-gray-500">{article.date}</span>
//                     </div>
//                     <h3 className="text-xl font-bold mb-2 text-gray-800">{article.title}</h3>
//                     <p className="text-sm text-gray-600 mb-4">{truncateText(article.summary)}</p>
//                     <div className="flex justify-between items-center">
//                       <span className="text-xs text-gray-500">{article.views} views</span>
//                       <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center">
//                         Read more <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-8 flex justify-center">
//               <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//                 View All Articles
//               </button>
//             </div>
//           </section>

//           {/* Student Life Section */}
//           <section className="mb-12 grid md:grid-cols-3 gap-8">
//             {/* Upcoming Events */}
//             <div className="md:col-span-1">
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                     </svg>
//                     Upcoming Events
//                   </h3>
//                 </div>
//                 <div className="p-5">
//                   {upcomingEvents.map((event) => (
//                     <div key={event.id} className="mb-5 pb-5 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                       <div className="flex items-start">
//                         <div className="bg-orange-100 text-orange-800 rounded-lg p-2 mr-3 text-center min-w-[50px]">
//                           <div className="font-bold text-lg">{event.day}</div>
//                           <div className="text-xs uppercase">{event.month}</div>
//                         </div>
//                         <div>
//                           <h4 className="font-bold mb-1 text-gray-800">{event.title}</h4>
//                           <p className="text-sm text-gray-600 mb-2">{event.time} • {event.location}</p>
//                           <p className="text-xs text-gray-500">{truncateText(event.description, 60)}</p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                   <button className="w-full mt-4 bg-orange-100 text-orange-700 py-2 rounded-lg font-medium hover:bg-orange-200 transition-colors">
//                     View All Events
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Teacher Spotlight */}
//             <div className="md:col-span-1">
//               <div className="bg-white rounded-xl shadow-md overflow-hidden h-full">
//                 <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                     </svg>
//                     Teacher Spotlight
//                   </h3>
//                 </div>
//                 {currentTeacher && (
//                   <div className="p-5 h-full flex flex-col">
//                     <div className="flex flex-col items-center mb-4">
//                       <div className="w-24 h-24 rounded-full bg-gray-200 mb-3 overflow-hidden border-4 border-purple-100">
//                         <img src={currentTeacher.image} alt={currentTeacher.name} className="w-full h-full object-cover" />
//                       </div>
//                       <h4 className="text-xl font-bold text-gray-800">{currentTeacher.name}</h4>
//                       <p className="text-purple-600 font-medium">{currentTeacher.subject}</p>
//                     </div>
//                     <blockquote className="italic text-gray-700 mb-4 px-2">
//                       "{currentTeacher.quote}"
//                     </blockquote>
//                     <p className="text-gray-600 text-sm mb-4">{truncateText(currentTeacher.bio, 150)}</p>
//                     <button className="mt-auto w-full bg-purple-100 text-purple-700 py-2 rounded-lg font-medium hover:bg-purple-200 transition-colors">
//                       Read Full Profile
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Most Popular Articles */}
//             <div className="md:col-span-1">
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
//                     </svg>
//                     Most Popular
//                   </h3>
//                 </div>
//                 <div className="p-5">
//                   <div className="space-y-4">
//                     {popularArticles.map((article, index) => (
//                       <div key={article.id} className="flex items-start p-3 bg-blue-50 rounded-lg">
//                         <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
//                           {index + 1}
//                         </div>
//                         <div>
//                           <h4 className="text-gray-800 font-medium">{article.title}</h4>
//                           <div className="flex justify-between items-center mt-1">
//                             <span className="text-xs text-gray-500">{article.category}</span>
//                             <span className="text-xs text-gray-500">{article.views} views</span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                   <button className="w-full mt-4 bg-blue-100 text-blue-700 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors">
//                     View All Popular Articles
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Photo Gallery */}
//           <section className="mb-12">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">Photo Gallery</h2>
//               <button className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
//                 View All Photos <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               {[1,2,3,4,5,6,7,8].map(i => (
//                 <div key={i} className="relative group aspect-square rounded-xl overflow-hidden shadow-md">
//                   <img 
//                     src={`/images/gallery-${i}.jpg`} 
//                     alt={`Gallery item ${i}`}
//                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                   />
//                   <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//                     <button className="bg-white/90 text-gray-800 p-2 rounded-full hover:bg-white transition-colors">
//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </section>

//           {/* Newsletter Signup */}
//           <section className="mb-12">
//             <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-xl p-8 text-white">
//               <div className="md:flex items-center">
//                 <div className="md:w-2/3 mb-6 md:mb-0">
//                   <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
//                   <p className="text-indigo-100">Subscribe to our monthly newsletter to get the latest school news, events, and achievements delivered to your inbox.</p>
//                 </div>
//                 <div className="md:w-1/3">
//                   <form className="flex">
//                     <input 
//                       type="email" 
//                       placeholder="Your email" 
//                       className="px-4 py-3 rounded-l-lg w-full text-gray-800 focus:outline-none"
//                     />
//                     <button 
//                       type="submit" 
//                       className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-r-lg font-medium transition-colors"
//                     >
//                       Subscribe
//                     </button>
//                   </form>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </main>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </>
//   );
// }





































// import { useState } from 'react'
// import Footer from '../components/Footer';

// export default function Home() {
//     const [activeTab] = useState('all');
//   const [searchQuery, setSearchQuery] = useState('');

//   // Sample data
//   const featuredNews = {
//     title: "School Wins Regional Science Fair with Innovative Solar Project",
//     summary: "Our team's groundbreaking solar energy solution impressed judges and won first place at the competition.",
//     content: "The team, led by science teacher Mr. Sharma, developed a portable solar-powered water purification system that can provide clean drinking water in disaster areas. The project competed against 35 other schools in the regional finals...",
//     author: "Priya Patel",
//     date: "May 15, 2023",
//     category: "Science",
//     image: "/images/science-fair.jpg",
//     authorImage: "/images/reporter1.jpg"
//   };

//   const news = {
//     academics: [
//       { title: "New STEM Lab Opens", summary: "State-of-the-art facility will enhance science education", date: "May 10, 2023", image: "/images/stem-lab.jpg" },
//       { title: "Debate Team Advances", summary: "Students qualify for national championships", date: "May 5, 2023", image: "/images/debate-team.jpg" }
//     ],
//     sports: [
//       { title: "Basketball Team Wins Championship", summary: "Varsity squad finishes undefeated season", date: "May 12, 2023", image: "/images/basketball-team.jpg" },
//       { title: "Swim Team Breaks Records", summary: "Three school records fall at regional meet", date: "May 8, 2023", image: "/images/swim-team.jpg" }
//     ],
//     events: [
//       { title: "Spring Music Concert", summary: "Annual showcase of student talent", date: "May 20, 2023", time: "7:00 PM", location: "School Auditorium", day: "20", month: "May" },
//       { title: "Career Day", summary: "Professionals from various fields to speak", date: "May 25, 2023", time: "9:00 AM", location: "Gymnasium", day: "25", month: "May" }
//     ]
//   };

//   const events = [
//     { title: "Spring Music Concert", description: "Featuring orchestra, band, and choir performances", date: "May 20, 2023", time: "7:00 PM", location: "School Auditorium", day: "20", month: "May" },
//     { title: "Career Day", description: "Meet professionals from various industries", date: "May 25, 2023", time: "9:00 AM - 2:00 PM", location: "Gymnasium", day: "25", month: "May" },
//     { title: "Final Exams Begin", description: "All grades", date: "June 5, 2023", time: "8:30 AM", location: "Classrooms", day: "5", month: "Jun" }
//   ];

//   const achievements = [
//     "Rahul Verma selected for National Mathematics Olympiad",
//     "Ananya Singh's artwork displayed at city art gallery",
//     "Robotics team qualifies for international competition",
//     "3 students receive perfect SAT scores"
//   ];

//   const allArticles = [
//     ...news.academics.map(a => ({...a, category: 'academics'})),
//     ...news.sports.map(a => ({...a, category: 'sports'})),
//     ...news.events.map(a => ({...a, category: 'events'}))
//   ];

//   const filteredArticles = allArticles.filter(article => {
//     const matchesCategory = activeTab === 'all' || article.category === activeTab;
//     const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
//                          article.summary.toLowerCase().includes(searchQuery.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });
//   return (
//    <>
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-indigo-900 text-white shadow-lg mt-2">
//         <div className="container mx-auto px-4 py-6">
//           <div className="flex flex-col md:flex-row justify-between items-center">
//             <div className="mb-4 md:mb-0 text-center md:text-left">
//               <h1 className="text-3xl font-bold">Puspanjali Post</h1>
//               <p className="text-indigo-200">The Voice of Our School Community</p>
//             </div>
//             <div className="w-full md:w-auto">
//               <div className="relative max-w-md mx-auto md:mx-0">
//                 <input
//                   type="text"
//                   placeholder="Search articles..."
//                   className="w-full px-4 py-2 rounded-full border border-white shadow-md bg-transparent text-white focus:outline-none"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                 />
//                 <button className="absolute right-3 top-2 text-white">
//                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

    

//       {/* Breaking News Ticker */}
//       <div className="bg-red-600 text-white py-2 px-4">
//         <div className="container mx-auto">
//           <div className="flex items-center">
//             <span className="font-bold mr-3 whitespace-nowrap">BREAKING:</span>
//             <div className="overflow-hidden">
//               <div className="animate-marquee whitespace-nowrap">
//                 School announces new hybrid learning program starting next semester • Annual science fair winners announced • Basketball championship parade this Friday at 3pm
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <main className="container mx-auto px-4 py-8">
//         {/* Featured Story */}
//         <section className="mb-12">
//           <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
//             <div className="md:flex">
//               <div className="md:w-1/2 bg-gray-100 h-80 flex items-center justify-center overflow-hidden relative">
//                 <img 
//                   src={featuredNews.image} 
//                   alt="Featured story" 
//                   className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
//                 />
//                 <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
//                   <h2 className="text-2xl font-bold text-white">Featured Story</h2>
//                 </div>
//               </div>
//               <div className="p-8 md:w-1/2">
//                 <div className="flex items-center mb-4">
//                   <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
//                     {featuredNews.category}
//                   </span>
//                   <span className="ml-3 text-sm text-gray-500">{featuredNews.date}</span>
//                 </div>
//                 <h3 className="text-2xl font-bold mb-3 text-gray-800">{featuredNews.title}</h3>
//                 <p className="text-gray-600 italic mb-4">{featuredNews.summary}</p>
//                 <p className="mb-6 text-gray-700 leading-relaxed">{featuredNews.content}</p>
//                 <div className="flex items-center">
//                   <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 overflow-hidden">
//                     <img src={featuredNews.authorImage} alt={featuredNews.author} className="w-full h-full object-cover" />
//                   </div>
//                   <div>
//                     <p className="text-sm font-medium text-gray-900">By {featuredNews.author}</p>
//                     <p className="text-xs text-gray-500">Staff Writer</p>
//                   </div>
//                   <button className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//                     Read Full Story
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Latest Articles */}
//         <section className="mb-12">
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">
//               {activeTab === 'all' ? 'Latest News' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
//             </h2>
//             <div className="flex items-center">
//               <span className="text-sm text-gray-500 mr-2">Sort by:</span>
//               <select className="bg-white border border-gray-300 rounded px-3 py-1 text-sm">
//                 <option>Newest</option>
//                 <option>Oldest</option>
//                 <option>Most Popular</option>
//               </select>
//             </div>
//           </div>

//           {filteredArticles.length > 0 ? (
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {filteredArticles.map((article, i) => (
//                 <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
//                   <div className="h-48 bg-gray-200 overflow-hidden">
//                     <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
//                   </div>
//                   <div className="p-5">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className={`text-xs font-semibold px-2 py-1 rounded ${
//                         article.category === 'academics' ? 'bg-blue-100 text-blue-800' :
//                         article.category === 'sports' ? 'bg-green-100 text-green-800' :
//                         'bg-purple-100 text-purple-800'
//                       }`}>
//                         {article.category}
//                       </span>
//                       <span className="text-xs text-gray-500">{article.date}</span>
//                     </div>
//                     <h3 className="text-xl font-bold mb-2 text-gray-800">{article.title}</h3>
//                     <p className="text-sm text-gray-600 mb-4">{article.summary}</p>
//                     <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center">
//                       Read more <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="bg-white rounded-lg shadow p-8 text-center">
//               <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//               <h3 className="text-xl font-medium text-gray-900 mt-4">No articles found</h3>
//               <p className="text-gray-500 mt-1">Try adjusting your search or filter criteria</p>
//             </div>
//           )}

//           <div className="mt-8 flex justify-center">
//             <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//               View All Articles
//             </button>
//           </div>
//         </section>

// import { useState, useEffect, useMemo } from 'react'
// import Footer from '../components/Footer';

// export default function Home() {
//   const [activeTab] = useState('all');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [breakingNews, setBreakingNews] = useState([]);
//   const [currentTeacher, setCurrentTeacher] = useState(null);

//   // Sample data with enhanced fields
//   const featuredNews = [
//     {
//       id: 1,
//       title: "School Wins Regional Science Fair with Innovative Solar Project",
//       summary: "Our team's groundbreaking solar energy solution impressed judges and won first place at the competition.",
//       content: "The team, led by science teacher Mr. Sharma, developed a portable solar-powered water purification system that can provide clean drinking water in disaster areas. The project competed against 35 other schools in the regional finals...",
//       author: "Priya Patel",
//       date: "May 15, 2023",
//       category: "Science",
//       image: "/images/science-fair.jpg",
//       authorImage: "/images/reporter1.jpg",
//       views: 245,
//       isBreaking: true,
//       publishedAt: new Date('2023-05-15T09:00:00'),
//       expiresAt: new Date('2023-05-16T09:00:00')
//     },
//     {
//       id: 2,
//       title: "New STEM Lab Opens with Cutting-Edge Technology",
//       summary: "State-of-the-art facility will transform science education at our school",
//       content: "The new STEM lab features 3D printers, robotics equipment, and virtual reality stations...",
//       author: "Rahul Verma",
//       date: "May 18, 2023",
//       category: "Academics",
//       image: "/images/stem-lab.jpg",
//       authorImage: "/images/reporter2.jpg",
//       views: 189,
//       isBreaking: false,
//       publishedAt: new Date('2023-05-18T10:00:00'),
//       expiresAt: new Date('2023-05-19T10:00:00')
//     },
//     {
//       id: 3,
//       title: "Basketball Team Wins Championship in Overtime Thriller",
//       summary: "Varsity squad finishes undefeated season with dramatic victory",
//       content: "In a game that will be remembered for years, our basketball team clinched the championship...",
//       author: "Ananya Singh",
//       date: "May 20, 2023",
//       category: "Sports",
//       image: "/images/basketball-team.jpg",
//       authorImage: "/images/reporter3.jpg",
//       views: 312,
//       isBreaking: true,
//       publishedAt: new Date('2023-05-20T18:00:00'),
//       expiresAt: new Date('2023-05-21T18:00:00')
//     }
//   ];

//   const news = {
//     academics: [
//       { 
//         id: 4,
//         title: "New STEM Lab Opens", 
//         summary: "State-of-the-art facility will enhance science education", 
//         date: "May 10, 2023", 
//         image: "/images/stem-lab.jpg",
//         views: 120,
//         publishedAt: new Date('2023-05-10T08:00:00'),
//         expiresAt: new Date('2023-05-11T08:00:00')
//       },
//       { 
//         id: 5,
//         title: "Debate Team Advances", 
//         summary: "Students qualify for national championships", 
//         date: "May 5, 2023", 
//         image: "/images/debate-team.jpg",
//         views: 95,
//         publishedAt: new Date('2023-05-05T14:00:00'),
//         expiresAt: new Date('2023-05-06T14:00:00')
//       }
//     ],
//     sports: [
//       { 
//         id: 6,
//         title: "Basketball Team Wins Championship", 
//         summary: "Varsity squad finishes undefeated season", 
//         date: "May 12, 2023", 
//         image: "/images/basketball-team.jpg",
//         views: 210,
//         publishedAt: new Date('2023-05-12T20:00:00'),
//         expiresAt: new Date('2023-05-13T20:00:00')
//       },
//       { 
//         id: 7,
//         title: "Swim Team Breaks Records", 
//         summary: "Three school records fall at regional meet", 
//         date: "May 8, 2023", 
//         image: "/images/swim-team.jpg",
//         views: 87,
//         publishedAt: new Date('2023-05-08T16:00:00'),
//         expiresAt: new Date('2023-05-09T16:00:00')
//       }
//     ],
//     events: [
//       { 
//         id: 8,
//         title: "Spring Music Concert", 
//         summary: "Annual showcase of student talent", 
//         date: "May 20, 2023", 
//         time: "7:00 PM", 
//         location: "School Auditorium", 
//         day: "20", 
//         month: "May",
//         views: 65,
//         publishedAt: new Date('2023-05-01T09:00:00'),
//         expiresAt: new Date('2023-05-21T23:59:59')
//       },
//       { 
//         id: 9,
//         title: "Career Day", 
//         summary: "Professionals from various fields to speak", 
//         date: "May 25, 2023", 
//         time: "9:00 AM", 
//         location: "Gymnasium", 
//         day: "25", 
//         month: "May",
//         views: 78,
//         publishedAt: new Date('2023-05-02T09:00:00'),
//         expiresAt: new Date('2023-05-26T23:59:59')
//       }
//     ]
//   };

//   const events = [
//     { 
//       id: 10,
//       title: "Spring Music Concert", 
//       description: "Featuring orchestra, band, and choir performances", 
//       date: "May 20, 2023", 
//       time: "7:00 PM", 
//       location: "School Auditorium", 
//       day: "20", 
//       month: "May",
//       eventDate: new Date('2023-05-20T19:00:00')
//     },
//     { 
//       id: 11,
//       title: "Career Day", 
//       description: "Meet professionals from various industries", 
//       date: "May 25, 2023", 
//       time: "9:00 AM - 2:00 PM", 
//       location: "Gymnasium", 
//       day: "25", 
//       month: "May",
//       eventDate: new Date('2023-05-25T09:00:00')
//     },
//     { 
//       id: 12,
//       title: "Final Exams Begin", 
//       description: "All grades", 
//       date: "June 5, 2023", 
//       time: "8:30 AM", 
//       location: "Classrooms", 
//       day: "5", 
//       month: "Jun",
//       eventDate: new Date('2023-06-05T08:30:00')
//     },
//     { 
//       id: 13,
//       title: "School Picnic", 
//       description: "Annual end-of-year celebration", 
//       date: "June 15, 2023", 
//       time: "10:00 AM - 3:00 PM", 
//       location: "City Park", 
//       day: "15", 
//       month: "Jun",
//       eventDate: new Date('2023-06-15T10:00:00')
//     }
//   ];

//   const achievements = [
//     "Rahul Verma selected for National Mathematics Olympiad",
//     "Ananya Singh's artwork displayed at city art gallery",
//     "Robotics team qualifies for international competition",
//     "3 students receive perfect SAT scores"
//   ];

//   const teachers = [
//     {
//       id: 1,
//       name: "Mr. Sharma",
//       subject: "Physics",
//       bio: "With 15 years of teaching experience, Mr. Sharma specializes in making complex physics concepts accessible to all students.",
//       image: "/images/teacher1.jpg",
//       quote: "Physics is not just about formulas, it's about understanding the universe."
//     },
//     {
//       id: 2,
//       name: "Ms. Kapoor",
//       subject: "Literature",
//       bio: "Ms. Kapoor has published two novels and brings her passion for storytelling to the classroom.",
//       image: "/images/teacher2.jpg",
//       quote: "Every student has a story worth telling."
//     },
//     {
//       id: 3,
//       name: "Mr. Gupta",
//       subject: "Mathematics",
//       bio: "Former engineer who brings real-world applications to math problems.",
//       image: "/images/teacher3.jpg",
//       quote: "Math is the language of the universe - let's learn to speak it fluently."
//     }
//   ];

//   // Combine all articles
//   const allArticles = [
//     ...featuredNews,
//     ...news.academics.map(a => ({...a, category: 'academics'})),
//     ...news.sports.map(a => ({...a, category: 'sports'})),
//     ...news.events.map(a => ({...a, category: 'events'}))
//   ];

//   // Filter articles based on search and active tab
//   const filteredArticles = useMemo(() => {
//     return allArticles.filter(article => {
//       const matchesCategory = activeTab === 'all' || article.category === activeTab;
//       const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
//                           article.summary.toLowerCase().includes(searchQuery.toLowerCase());
//       return matchesCategory && matchesSearch;
//     }).sort((a, b) => b.publishedAt - a.publishedAt); // Sort by newest first
//   }, [allArticles, activeTab, searchQuery]);

//   // Get latest 3-5 articles
//   const latestArticles = useMemo(() => {
//     return [...allArticles]
//       .sort((a, b) => b.publishedAt - a.publishedAt)
//       .slice(0, 5);
//   }, [allArticles]);

//   // Get most popular articles (by views)
//   const popularArticles = useMemo(() => {
//     return [...allArticles]
//       .sort((a, b) => b.views - a.views)
//       .slice(0, 5);
//   }, [allArticles]);

//   // Get upcoming events (next 3)
//   const upcomingEvents = useMemo(() => {
//     const now = new Date();
//     return [...events]
//       .filter(event => event.eventDate > now)
//       .sort((a, b) => a.eventDate - b.eventDate)
//       .slice(0, 3);
//   }, [events]);

//   // Get breaking news (not expired)
//   const activeBreakingNews = useMemo(() => {
//     const now = new Date();
//     return allArticles.filter(article => 
//       article.isBreaking && article.expiresAt > now
//     );
//   }, [allArticles]);

//   // Auto-rotate hero banner
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide(prev => (prev + 1) % featuredNews.length);
//     }, 5000); // Rotate every 5 seconds

//     return () => clearInterval(interval);
//   }, [featuredNews.length]);

//   // Auto-update teacher spotlight daily
//   useEffect(() => {
//     const updateTeacher = () => {
//       const today = new Date().getDate();
//       const teacherIndex = today % teachers.length;
//       setCurrentTeacher(teachers[teacherIndex]);
//     };

//     updateTeacher();
//     const interval = setInterval(updateTeacher, 86400000); // Update daily

//     return () => clearInterval(interval);
//   }, [teachers]);

//   // Auto-update breaking news ticker
//   useEffect(() => {
//     const updateBreakingNews = () => {
//       const now = new Date();
//       const activeNews = allArticles.filter(article => 
//         article.isBreaking && article.expiresAt > now
//       );
//       setBreakingNews(activeNews);
//     };

//     updateBreakingNews();
//     const interval = setInterval(updateBreakingNews, 3600000); // Check hourly

//     return () => clearInterval(interval);
//   }, [allArticles]);

//   // Truncate text to 100 characters
//   const truncateText = (text, length = 100) => {
//     return text.length > length ? text.substring(0, length) + '...' : text;
//   };

//   return (
//     <>
//       <div className="min-h-screen bg-gray-50">
//         {/* Header */}
//         <header className="bg-indigo-900 text-white shadow-lg mt-2">
//           <div className="container mx-auto px-4 py-6">
//             <div className="flex flex-col md:flex-row justify-between items-center">
//               <div className="mb-4 md:mb-0 text-center md:text-left">
//                 <h1 className="text-3xl font-bold">Puspanjali Post</h1>
//                 <p className="text-indigo-200">The Voice of Our School Community</p>
//               </div>
//               <div className="w-full md:w-auto">
//                 <div className="relative max-w-md mx-auto md:mx-0">
//                   <input
//                     type="text"
//                     placeholder="Search articles..."
//                     className="w-full px-4 py-2 rounded-full border border-white shadow-md bg-transparent text-white focus:outline-none"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                   />
//                   <button className="absolute right-3 top-2 text-white">
//                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Breaking News Ticker */}
//         {activeBreakingNews.length > 0 && (
//           <div className="bg-red-600 text-white py-2 px-4">
//             <div className="container mx-auto">
//               <div className="flex items-center">
//                 <span className="font-bold mr-3 whitespace-nowrap">BREAKING:</span>
//                 <div className="overflow-hidden">
//                   <div className="animate-marquee whitespace-nowrap">
//                     {activeBreakingNews.map((news, index) => (
//                       <span key={news.id} className="mr-8">
//                         {news.title} • 
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         <main className="container mx-auto px-4 py-8">
//           {/* Hero Banner with Auto-Rotating Featured Stories */}
//           <section className="mb-12">
//             <div className="relative bg-white rounded-xl shadow-lg overflow-hidden">
//               <div className="relative h-96 w-full">
//                 {featuredNews.map((story, index) => (
//                   <div 
//                     key={story.id}
//                     className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
//                   >
//                     <div className="md:flex h-full">
//                       <div className="md:w-1/2 h-full flex items-center justify-center overflow-hidden relative">
//                         <img 
//                           src={story.image} 
//                           alt={story.title} 
//                           className="w-full h-full object-cover"
//                         />
//                         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
//                           <h2 className="text-2xl font-bold text-white">
//                             {story.isBreaking && (
//                               <span className="bg-red-600 text-white text-sm px-2 py-1 rounded mr-2">
//                                 BREAKING
//                               </span>
//                             )}
//                             Featured Story
//                           </h2>
//                         </div>
//                       </div>
//                       <div className="p-8 md:w-1/2">
//                         <div className="flex items-center mb-4">
//                           <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
//                             {story.category}
//                           </span>
//                           <span className="ml-3 text-sm text-gray-500">{story.date}</span>
//                           <span className="ml-auto text-sm text-gray-500">
//                             {story.views} views
//                           </span>
//                         </div>
//                         <h3 className="text-2xl font-bold mb-3 text-gray-800">{story.title}</h3>
//                         <p className="text-gray-600 italic mb-4">{story.summary}</p>
//                         <p className="mb-6 text-gray-700 leading-relaxed">{truncateText(story.content)}</p>
//                         <div className="flex items-center">
//                           <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 overflow-hidden">
//                             <img src={story.authorImage} alt={story.author} className="w-full h-full object-cover" />
//                           </div>
//                           <div>
//                             <p className="text-sm font-medium text-gray-900">By {story.author}</p>
//                             <p className="text-xs text-gray-500">Staff Writer</p>
//                           </div>
//                           <button className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//                             Read Full Story
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//               <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
//                 {featuredNews.map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setCurrentSlide(index)}
//                     className={`w-3 h-3 rounded-full ${index === currentSlide ? 'bg-indigo-600' : 'bg-gray-300'}`}
//                     aria-label={`Go to slide ${index + 1}`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </section>

//           {/* Latest Articles */}
//           <section className="mb-12">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">
//                 Latest News
//               </h2>
//               <div className="flex items-center">
//                 <span className="text-sm text-gray-500 mr-2">Sort by:</span>
//                 <select className="bg-white border border-gray-300 rounded px-3 py-1 text-sm">
//                   <option>Newest</option>
//                   <option>Oldest</option>
//                   <option>Most Popular</option>
//                 </select>
//               </div>
//             </div>

//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {latestArticles.map((article) => (
//                 <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
//                   <div className="h-48 bg-gray-200 overflow-hidden">
//                     <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
//                   </div>
//                   <div className="p-5">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className={`text-xs font-semibold px-2 py-1 rounded ${
//                         article.category === 'academics' ? 'bg-blue-100 text-blue-800' :
//                         article.category === 'sports' ? 'bg-green-100 text-green-800' :
//                         'bg-purple-100 text-purple-800'
//                       }`}>
//                         {article.category}
//                       </span>
//                       <span className="text-xs text-gray-500">{article.date}</span>
//                     </div>
//                     <h3 className="text-xl font-bold mb-2 text-gray-800">{article.title}</h3>
//                     <p className="text-sm text-gray-600 mb-4">{truncateText(article.summary)}</p>
//                     <div className="flex justify-between items-center">
//                       <span className="text-xs text-gray-500">{article.views} views</span>
//                       <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center">
//                         Read more <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-8 flex justify-center">
//               <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//                 View All Articles
//               </button>
//             </div>
//           </section>

//           {/* Student Life Section */}
//           <section className="mb-12 grid md:grid-cols-3 gap-8">
//             {/* Upcoming Events */}
//             <div className="md:col-span-1">
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                     </svg>
//                     Upcoming Events
//                   </h3>
//                 </div>
//                 <div className="p-5">
//                   {upcomingEvents.map((event) => (
//                     <div key={event.id} className="mb-5 pb-5 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                       <div className="flex items-start">
//                         <div className="bg-orange-100 text-orange-800 rounded-lg p-2 mr-3 text-center min-w-[50px]">
//                           <div className="font-bold text-lg">{event.day}</div>
//                           <div className="text-xs uppercase">{event.month}</div>
//                         </div>
//                         <div>
//                           <h4 className="font-bold mb-1 text-gray-800">{event.title}</h4>
//                           <p className="text-sm text-gray-600 mb-2">{event.time} • {event.location}</p>
//                           <p className="text-xs text-gray-500">{truncateText(event.description, 60)}</p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                   <button className="w-full mt-4 bg-orange-100 text-orange-700 py-2 rounded-lg font-medium hover:bg-orange-200 transition-colors">
//                     View All Events
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Teacher Spotlight */}
//             <div className="md:col-span-1">
//               <div className="bg-white rounded-xl shadow-md overflow-hidden h-full">
//                 <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                     </svg>
//                     Teacher Spotlight
//                   </h3>
//                 </div>
//                 {currentTeacher && (
//                   <div className="p-5 h-full flex flex-col">
//                     <div className="flex flex-col items-center mb-4">
//                       <div className="w-24 h-24 rounded-full bg-gray-200 mb-3 overflow-hidden border-4 border-purple-100">
//                         <img src={currentTeacher.image} alt={currentTeacher.name} className="w-full h-full object-cover" />
//                       </div>
//                       <h4 className="text-xl font-bold text-gray-800">{currentTeacher.name}</h4>
//                       <p className="text-purple-600 font-medium">{currentTeacher.subject}</p>
//                     </div>
//                     <blockquote className="italic text-gray-700 mb-4 px-2">
//                       "{currentTeacher.quote}"
//                     </blockquote>
//                     <p className="text-gray-600 text-sm mb-4">{truncateText(currentTeacher.bio, 150)}</p>
//                     <button className="mt-auto w-full bg-purple-100 text-purple-700 py-2 rounded-lg font-medium hover:bg-purple-200 transition-colors">
//                       Read Full Profile
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Most Popular Articles */}
//             <div className="md:col-span-1">
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
//                     </svg>
//                     Most Popular
//                   </h3>
//                 </div>
//                 <div className="p-5">
//                   <div className="space-y-4">
//                     {popularArticles.map((article, index) => (
//                       <div key={article.id} className="flex items-start p-3 bg-blue-50 rounded-lg">
//                         <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
//                           {index + 1}
//                         </div>
//                         <div>
//                           <h4 className="text-gray-800 font-medium">{article.title}</h4>
//                           <div className="flex justify-between items-center mt-1">
//                             <span className="text-xs text-gray-500">{article.category}</span>
//                             <span className="text-xs text-gray-500">{article.views} views</span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                   <button className="w-full mt-4 bg-blue-100 text-blue-700 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors">
//                     View All Popular Articles
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </section>

//         {/* Student Life Section */}
//         <section className="mb-12">
//           <h2 className="text-3xl font-bold mb-6 border-b-2 border-indigo-200 pb-3 text-indigo-900">Student Life</h2>
//           <div className="grid md:grid-cols-2 gap-8">
//             {/* Upcoming Events */}
//             <div>
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                     </svg>
//                     Upcoming Events
//                   </h3>
//                 </div>
//                 <div className="p-5">
//                   {events.map((event, i) => (
//                     <div key={i} className="mb-5 pb-5 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                       <div className="flex items-start">
//                         <div className="bg-orange-100 text-orange-800 rounded-lg p-2 mr-3 text-center min-w-[50px]">
//                           <div className="font-bold text-lg">{event.day}</div>
//                           <div className="text-xs uppercase">{event.month}</div>
//                         </div>
//                         <div>
//                           <h4 className="font-bold mb-1 text-gray-800">{event.title}</h4>
//                           <p className="text-sm text-gray-600 mb-2">{event.time} • {event.location}</p>
//                           <p className="text-xs text-gray-500">{event.description}</p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                   <button className="w-full mt-4 bg-orange-100 text-orange-700 py-2 rounded-lg font-medium hover:bg-orange-200 transition-colors">
//                     View All Events
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Student Achievements */}
//             <div>
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white p-4">
//                   <h3 className="font-bold text-lg flex items-center">
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                     </svg>
//                     Student Achievements
//                   </h3>
//                 </div>
//                 <div className="p-5">
//                   <div className="space-y-4">
//                     {achievements.map((item, i) => (
//                       <div key={i} className="flex items-start p-3 bg-teal-50 rounded-lg">
//                         <div className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
//                           {i+1}
//                         </div>
//                         <div>
//                           <p className="text-gray-800">{item}</p>
//                           <p className="text-xs text-gray-500 mt-1">Recognized on {new Date().toLocaleDateString()}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                   <button className="w-full mt-4 bg-teal-100 text-teal-700 py-2 rounded-lg font-medium hover:bg-teal-200 transition-colors">
//                     View All Achievements
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Photo Gallery */}
//         <section className="mb-12">
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">Photo Gallery</h2>
//             <button className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
//               View All Photos <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </button>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             {[1,2,3,4,5,6,7,8].map(i => (
//               <div key={i} className="relative group aspect-square rounded-xl overflow-hidden shadow-md">
//                 <img 
//                   src={`/images/gallery-${i}.jpg`} 
//                   alt={`Gallery item ${i}`}
//                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//                   <button className="bg-white/90 text-gray-800 p-2 rounded-full hover:bg-white transition-colors">
//                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Opinion Section */}
//         <section className="mb-12">
//           <h2 className="text-3xl font-bold mb-6 border-b-2 border-indigo-200 pb-3 text-indigo-900">Opinion</h2>
//           <div className="grid md:grid-cols-2 gap-8">
//             {/* Featured Opinion */}
//             <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//               <div className="p-6">
//                 <div className="flex items-center mb-4">
//                   <div className="w-12 h-12 rounded-full bg-gray-300 mr-3 overflow-hidden">
//                     <img src="/images/student1.jpg" alt="Student" className="w-full h-full object-cover" />
//                   </div>
//                   <div>
//                     <p className="font-medium text-gray-900">Rahul Verma</p>
//                     <p className="text-xs text-gray-500">Grade 11</p>
//                   </div>
//                 </div>
//                 <h3 className="text-xl font-bold mb-3 text-gray-800">Why We Need More Extracurricular Options</h3>
//                 <p className="text-gray-700 mb-4">As students, we're often told to explore our interests, but with limited club options, many of us don't get that opportunity. The school currently offers 12 clubs, but compared to neighboring schools that average 25+ options, we're falling behind...</p>
//                 <div className="flex justify-between items-center">
//                   <span className="text-xs text-gray-500">May 10, 2023</span>
//                   <button className="text-orange-600 hover:text-orange-800 text-sm font-medium">
//                     Read Full Opinion →
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Opinion List */}
//             <div>
//               {[
//                 {title: "School Lunch Quality Needs Improvement", author: "Ananya Singh", date: "May 8, 2023"},
//                 {title: "The Benefits of Later School Start Times", author: "Arjun Patel", date: "May 5, 2023"},
//                 {title: "Why Mental Health Days Should Be Excused", author: "Neha Gupta", date: "May 3, 2023"}
//               ].map((item, i) => (
//                 <div key={i} className="bg-white rounded-lg shadow-sm p-4 mb-4 last:mb-0">
//                   <h4 className="font-bold mb-1 text-gray-800">{item.title}</h4>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm text-gray-600">By {item.author}</span>
//                     <span className="text-xs text-gray-500">{item.date}</span>
//                   </div>
//                 </div>
//               ))}
//               <button className="w-full mt-2 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
//                 View All Opinion Pieces
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* Newsletter Signup */}
//         <section className="mb-12">
//           <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-xl p-8 text-white">
//             <div className="md:flex items-center">
//               <div className="md:w-2/3 mb-6 md:mb-0">
//                 <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
//                 <p className="text-indigo-100">Subscribe to our monthly newsletter to get the latest school news, events, and achievements delivered to your inbox.</p>
//               </div>
//               <div className="md:w-1/3">
//                 <form className="flex">
//                   <input 
//                     type="email" 
//                     placeholder="Your email" 
//                     className="px-4 py-3 rounded-l-lg w-full text-gray-800 focus:outline-none"
//                   />
//                   <button 
//                     type="submit" 
//                     className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-r-lg font-medium transition-colors"
//                   >
//                     Subscribe
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//      <Footer />
//     </div>
//    </>
//   )
// }















// import { useState, useEffect } from 'react';

// export default function Home() {
//   // Featured news story
//   const [featuredNews] = useState({
//     title: "Puspanjali Wins Regional Science Olympiad",
//     summary: "Our students brought home 5 gold medals in the competition",
//     date: "Ashad 28, 2081",
//     content: "The science team achieved unprecedented success at the 45th Regional Science Olympiad, winning top honors in Physics, Chemistry, and Biology.",
//     image: "/images/science-win.jpg",
//     author: "Science Department"
//   });

//   // Breaking news items
//   const [breakingNews] = useState([
//     "Admissions open for 2082 session - Deadline Shrawan 15",
//     "New Robotics Lab starting next term",
//     "Annual Sports Day on Bhadra 5-7"
//   ]);

//   // Current breaking news index
//   const [currentBreakingIndex, setCurrentBreakingIndex] = useState(0);

//   // Auto-rotate breaking news
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentBreakingIndex(prev => (prev + 1) % breakingNews.length);
//     }, 5000); // Rotate every 5 seconds

//     return () => clearInterval(interval);
//   }, [breakingNews.length]);

//   // News by category
//   const [news] = useState({
//     academics: [
//       {
//         title: "New CBSE Curriculum Implemented",
//         summary: "Updated NCERT syllabus adopted for all classes",
//         date: "Jestha 15, 2081"
//       },
//       {
//         title: "Class 12 Results: 98.7% Pass Rate",
//         summary: "17 students scored above 90% in science stream",
//         date: "Baisakh 30, 2081"
//       }
//     ],
//     sports: [
//       {
//         title: "Basketball Team Champions",
//         summary: "Defeated St. Xavier's in final match 68-65",
//         date: "Chaitra 12, 2081"
//       }
//     ],
//     events: [
//       {
//         title: "Literary Fest Success",
//         summary: "300+ participants at 3-day event",
//         date: "Falgun 28, 2081"
//       }
//     ]
//   });

//   // Upcoming events
//   const [events] = useState([
//     {
//       title: "Parents-Teacher Meeting",
//       date: "Shrawan 10, 2081",
//       time: "10:00 AM"
//     },
//     {
//       title: "Summer Vacation Starts",
//       date: "Shrawan 25, 2081"
//     }
//   ]);

//   // Student achievements
//   const [achievements] = useState([
//     "Aarav Patel wins National Math Olympiad",
//     "Coding Club qualifies for internationals",
//     "School choir selected for National Youth Festival"
//   ]);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-blue-800 text-white py-4">
//         <div className="container mx-auto px-4">
//           <h1 className="text-3xl font-bold">PUSPANJALI POST</h1>
//           <p className="text-blue-200">School Newspaper Since 2052 B.S.</p>
//         </div>
//       </header>

//       {/* Enhanced Breaking News Ticker */}
//       <div className="bg-red-600 text-white py-2 px-4 overflow-hidden">
//         <div className="container mx-auto flex items-center">
//           <span className="font-bold mr-3 whitespace-nowrap">LATEST:</span>
//           <div className="flex-1 overflow-hidden relative h-6">
//             {breakingNews.map((item, index) => (
//               <div 
//                 key={index}
//                 className={`absolute top-0 left-0 w-full transition-opacity duration-500 ${index === currentBreakingIndex ? 'opacity-100' : 'opacity-0'}`}
//               >
//                 {item}
//               </div>
//             ))}
//           </div>
//           <div className="flex space-x-1 ml-4">
//             {breakingNews.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentBreakingIndex(index)}
//                 className={`w-2 h-2 rounded-full ${index === currentBreakingIndex ? 'bg-white' : 'bg-white bg-opacity-50'}`}
//                 aria-label={`View news item ${index + 1}`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <main className="container mx-auto px-4 py-6">
//         {/* Welcome Section */}
//         <section className="mb-8 bg-white p-6 rounded-lg shadow">
//           <h2 className="text-2xl font-bold mb-4">Welcome to Our School Newspaper</h2>
//           <p className="mb-4">
//             Stay updated with news, events and achievements from Puspanjali Secondary School.
//           </p>
//           <div className="flex gap-4">
//             <button className="bg-blue-700 text-white px-4 py-2 rounded">
//               Latest Edition
//             </button>
//             <button className="border border-blue-700 text-blue-700 px-4 py-2 rounded">
//               Past Issues
//             </button>
//           </div>
//         </section>

//         {/* Featured Story */}
//          <section className="mb-12">
//       <h2 className="text-3xl font-bold mb-6 border-b-2 border-indigo-200 pb-3 text-indigo-900">Featured Story</h2>
//       <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
//         <div className="md:flex">
//           <div className="md:w-1/2 bg-gray-100 h-80 flex items-center justify-center overflow-hidden">
//             <img 
//               src={featuredNews.image} 
//               alt="Featured story" 
//               className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
//             />
//           </div>
//           <div className="p-8 md:w-1/2">
//             <div className="flex items-center mb-4">
//               <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
//                 {featuredNews.category}
//               </span>
//               <span className="ml-3 text-sm text-gray-500">{featuredNews.date}</span>
//             </div>
//             <h3 className="text-2xl font-bold mb-3 text-gray-800">{featuredNews.title}</h3>
//             <p className="text-gray-600 italic mb-4">{featuredNews.summary}</p>
//             <p className="mb-6 text-gray-700 leading-relaxed">{featuredNews.content}</p>
//             <div className="flex items-center">
//               <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 overflow-hidden">
//                 <img src={featuredNews.authorImage} alt={featuredNews.author} className="w-full h-full object-cover" />
//               </div>
//               <div>
//                 <p className="text-sm font-medium text-gray-900">By {featuredNews.author}</p>
//                 <p className="text-xs text-gray-500">Staff Writer</p>
//               </div>
//               <button className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//                 Read Full Story
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* News Sections - Enhanced Grid */}
//     <section className="mb-12">
//       <h2 className="text-3xl font-bold mb-6 border-b-2 border-indigo-200 pb-3 text-indigo-900">Latest Updates</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {/* Academics */}
//         <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
//           <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4">
//             <h3 className="font-bold text-lg flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
//               </svg>
//               Academics
//             </h3>
//           </div>
//           <div className="p-5">
//             {news.academics.map((item, i) => (
//               <div key={i} className="mb-5 pb-5 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                 <h4 className="font-bold mb-2 text-gray-800 hover:text-blue-600 transition-colors">
//                   <a href="#">{item.title}</a>
//                 </h4>
//                 <p className="text-sm text-gray-600 mb-3">{item.summary}</p>
//                 <div className="flex justify-between items-center">
//                   <span className="text-xs text-gray-500">{item.date}</span>
//                   <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
//                     Read More →
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Sports */}
//         <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
//           <div className="bg-gradient-to-r from-green-600 to-green-800 text-white p-4">
//             <h3 className="font-bold text-lg flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//               </svg>
//               Sports
//             </h3>
//           </div>
//           <div className="p-5">
//             {news.sports.map((item, i) => (
//               <div key={i} className="mb-5 pb-5 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                 <div className="relative mb-3 h-40 bg-gray-200 rounded-lg overflow-hidden">
//                   <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
//                   <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
//                     <h4 className="font-bold text-white">{item.title}</h4>
//                   </div>
//                 </div>
//                 <p className="text-sm text-gray-600 mb-3">{item.summary}</p>
//                 <div className="flex justify-between items-center">
//                   <span className="text-xs text-gray-500">{item.date}</span>
//                   <button className="text-xs text-green-600 hover:text-green-800 font-medium">
//                     Read More →
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Events */}
//         <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
//           <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-4">
//             <h3 className="font-bold text-lg flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//               </svg>
//               Events
//             </h3>
//           </div>
//           <div className="p-5">
//             {news.events.map((item, i) => (
//               <div key={i} className="mb-5 pb-5 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                 <div className="flex items-start">
//                   <div className="bg-purple-100 text-purple-800 rounded-lg p-2 mr-3 text-center min-w-[50px]">
//                     <div className="font-bold text-lg">{item.day}</div>
//                     <div className="text-xs uppercase">{item.month}</div>
//                   </div>
//                   <div>
//                     <h4 className="font-bold mb-1 text-gray-800 hover:text-purple-600 transition-colors">
//                       <a href="#">{item.title}</a>
//                     </h4>
//                     <p className="text-sm text-gray-600">{item.time} • {item.location}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* Student Life Section */}
//     <section className="mb-12">
//       <h2 className="text-3xl font-bold mb-6 border-b-2 border-indigo-200 pb-3 text-indigo-900">Student Life</h2>
//       <div className="grid md:grid-cols-2 gap-8">
//         {/* Upcoming Events - Enhanced */}
//         <div>
//           <div className="bg-white rounded-xl shadow-md overflow-hidden">
//             <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white p-4">
//               <h3 className="font-bold text-lg flex items-center">
//                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                 </svg>
//                 Upcoming Events
//               </h3>
//             </div>
//             <div className="p-5">
//               {events.map((event, i) => (
//                 <div key={i} className="mb-5 pb-5 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                   <div className="flex items-start">
//                     <div className="bg-orange-100 text-orange-800 rounded-lg p-2 mr-3 text-center min-w-[50px]">
//                       <div className="font-bold text-lg">{event.day}</div>
//                       <div className="text-xs uppercase">{event.month}</div>
//                     </div>
//                     <div>
//                       <h4 className="font-bold mb-1 text-gray-800">{event.title}</h4>
//                       <p className="text-sm text-gray-600 mb-2">{event.time} • {event.location}</p>
//                       <p className="text-xs text-gray-500">{event.description}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//               <button className="w-full mt-4 bg-orange-100 text-orange-700 py-2 rounded-lg font-medium hover:bg-orange-200 transition-colors">
//                 View All Events
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Student Achievements - Enhanced */}
//         <div>
//           <div className="bg-white rounded-xl shadow-md overflow-hidden">
//             <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white p-4">
//               <h3 className="font-bold text-lg flex items-center">
//                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//                 Student Achievements
//               </h3>
//             </div>
//             <div className="p-5">
//               <div className="space-y-4">
//                 {achievements.map((item, i) => (
//                   <div key={i} className="flex items-start p-3 bg-teal-50 rounded-lg">
//                     <div className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
//                       {i+1}
//                     </div>
//                     <div>
//                       <p className="text-gray-800">{item}</p>
//                       <p className="text-xs text-gray-500 mt-1">Recognized on {new Date().toLocaleDateString()}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//               <button className="w-full mt-4 bg-teal-100 text-teal-700 py-2 rounded-lg font-medium hover:bg-teal-200 transition-colors">
//                 View All Achievements
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* Photo Gallery - Enhanced */}
//     <section className="mb-12">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-3xl font-bold border-b-2 border-indigo-200 pb-3 text-indigo-900">Photo Gallery</h2>
//         <button className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
//           View All Photos <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//           </svg>
//         </button>
//       </div>
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {[1,2,3,4,5,6,7,8].map(i => (
//           <div key={i} className="relative group aspect-square rounded-xl overflow-hidden shadow-md">
//             <img 
//               src={`/images/gallery-${i}.jpg`} 
//               alt={`Gallery item ${i}`}
//               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//             />
//             <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//               <button className="bg-white/90 text-gray-800 p-2 rounded-full hover:bg-white transition-colors">
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>

//     {/* New: Teacher Spotlight Section */}
//     <section className="mb-12">
//       <h2 className="text-3xl font-bold mb-6 border-b-2 border-indigo-200 pb-3 text-indigo-900">Teacher Spotlight</h2>
//       <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//         <div className="md:flex">
//           <div className="md:w-1/3 bg-gray-100 h-80 flex items-center justify-center overflow-hidden">
//             <img 
//               src="/images/teacher-spotlight.jpg" 
//               alt="Teacher Spotlight" 
//               className="w-full h-full object-cover" 
//             />
//           </div>
//           <div className="p-8 md:w-2/3">
//             <h3 className="text-2xl font-bold mb-2 text-gray-800">Meet Mr. Sharma: Our Science Department Head</h3>
//             <p className="text-indigo-600 font-medium mb-4">25 Years of Inspiring Young Minds</p>
//             <p className="text-gray-700 mb-6 leading-relaxed">
//               This month we shine the spotlight on Mr. Rajesh Sharma who recently celebrated 25 years of teaching at our school. 
//               Known for his innovative teaching methods and passion for science, Mr. Sharma has mentored countless students 
//               who have gone on to pursue careers in STEM fields...
//             </p>
//             <div className="flex flex-wrap gap-3 mb-6">
//               <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">Science</span>
//               <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">Mentorship</span>
//               <span className="bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full">Innovation</span>
//             </div>
//             <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//               Read Full Interview
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* New: Newsletter Signup */}
//     <section className="mb-12">
//       <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-xl p-8 text-white">
//         <div className="md:flex items-center">
//           <div className="md:w-2/3 mb-6 md:mb-0">
//             <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
//             <p className="text-indigo-100">Subscribe to our monthly newsletter to get the latest school news, events, and achievements delivered to your inbox.</p>
//           </div>
//           <div className="md:w-1/3">
//             <form className="flex">
//               <input 
//                 type="email" 
//                 placeholder="Your email" 
//                 className="px-4 py-3 rounded-l-lg w-full text-gray-800 focus:outline-none"
//               />
//               <button 
//                 type="submit" 
//                 className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-r-lg font-medium transition-colors"
//               >
//                 Subscribe
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   </main>

//   {/* Enhanced Footer */}
//   <footer className="bg-gray-900 text-white pt-12 pb-6">
//     <div className="container mx-auto px-4">
//       <div className="grid md:grid-cols-4 gap-8 mb-8">
//         <div>
//           <h3 className="text-xl font-bold mb-4">Puspanjali Post</h3>
//           <p className="text-gray-400 mb-4">The official student-run newspaper of Puspanjali Secondary School.</p>
//           <div className="flex space-x-4">
//             <a href="#" className="text-gray-400 hover:text-white">
//               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
//               </svg>
//             </a>
//             <a href="#" className="text-gray-400 hover:text-white">
//               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
//               </svg>
//             </a>
//             <a href="#" className="text-gray-400 hover:text-white">
//               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
//               </svg>
//             </a>
//           </div>
//         </div>
//         <div>
//           <h4 className="font-bold text-lg mb-4">Quick Links</h4>
//           <ul className="space-y-2">
//             <li><a href="#" className="text-gray-400 hover:text-white">Home</a></li>
//             <li><a href="#" className="text-gray-400 hover:text-white">News Archive</a></li>
//             <li><a href="#" className="text-gray-400 hover:text-white">Event Calendar</a></li>
//             <li><a href="#" className="text-gray-400 hover:text-white">Photo Gallery</a></li>
//             <li><a href="#" className="text-gray-400 hover:text-white">Submit News</a></li>
//           </ul>
//         </div>
//         <div>
//           <h4 className="font-bold text-lg mb-4">Categories</h4>
//           <ul className="space-y-2">
//             <li><a href="#" className="text-gray-400 hover:text-white">Academics</a></li>
//             <li><a href="#" className="text-gray-400 hover:text-white">Sports</a></li>
//             <li><a href="#" className="text-gray-400 hover:text-white">Arts</a></li>
//             <li><a href="#" className="text-gray-400 hover:text-white">Clubs</a></li>
//             <li><a href="#" className="text-gray-400 hover:text-white">Community</a></li>
//           </ul>
//         </div>
//         <div>
//           <h4 className="font-bold text-lg mb-4">Contact Us</h4>
//           <address className="not-italic text-gray-400">
//             <p className="mb-2">Puspanjali Secondary School</p>
//             <p className="mb-2">123 Education Road</p>
//             <p className="mb-2">New Delhi, 110001</p>
//             <p className="mb-2">Email: newspaper@puspanjali.edu</p>
//             <p>Phone: (011) 2345-6789</p>
//           </address>
//         </div>
//       </div>
//       <div className="border-t border-gray-800 pt-6 text-center text-gray-400 text-sm">
//         <p>© {new Date().getFullYear()} Puspanjali Post - School Newspaper. All rights reserved.</p>
//         <p className="mt-2">Published by the Journalism Club of Puspanjali Secondary School</p>
//       </div>
//     </div>
//   </footer>
//     </div>
//   );
// }





































// import { useState } from 'react';
// import Head from 'next/head';

// export default function Home() {
//   // Featured news story
//   const [featuredNews] = useState({
//     title: "Puspanjali Wins Regional Science Olympiad",
//     summary: "Our students brought home 5 gold medals in the competition",
//     date: "Ashad 28, 2081",
//     content: "The science team achieved unprecedented success at the 45th Regional Science Olympiad, winning top honors in Physics, Chemistry, and Biology.",
//     image: "/images/science-win.jpg",
//     author: "Science Department"
//   });

//   // Breaking news items
//   const [breakingNews] = useState([
//     "Admissions open for 2082 session - Deadline Shrawan 15",
//     "New Robotics Lab starting next term",
//     "Annual Sports Day on Bhadra 5-7"
//   ]);

//   // News by category
//   const [news] = useState({
//     academics: [
//       {
//         title: "New CBSE Curriculum Implemented",
//         summary: "Updated NCERT syllabus adopted for all classes",
//         date: "Jestha 15, 2081"
//       },
//       {
//         title: "Class 12 Results: 98.7% Pass Rate",
//         summary: "17 students scored above 90% in science stream",
//         date: "Baisakh 30, 2081"
//       }
//     ],
//     sports: [
//       {
//         title: "Basketball Team Champions",
//         summary: "Defeated St. Xavier's in final match 68-65",
//         date: "Chaitra 12, 2081"
//       }
//     ],
//     events: [
//       {
//         title: "Literary Fest Success",
//         summary: "300+ participants at 3-day event",
//         date: "Falgun 28, 2081"
//       }
//     ]
//   });

//   // Upcoming events
//   const [events] = useState([
//     {
//       title: "Parents-Teacher Meeting",
//       date: "Shrawan 10, 2081",
//       time: "10:00 AM"
//     },
//     {
//       title: "Summer Vacation Starts",
//       date: "Shrawan 25, 2081"
//     }
//   ]);

//   // Student achievements
//   const [achievements] = useState([
//     "Aarav Patel wins National Math Olympiad",
//     "Coding Club qualifies for internationals",
//     "School choir selected for National Youth Festival"
//   ]);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Head>
//         <title>Puspanjali Post - School Newspaper</title>
//         <meta name="description" content="Latest news from Puspanjali Secondary School" />
//       </Head>

//       {/* Header */}
//       <header className="bg-blue-800 text-white py-4">
//         <div className="container mx-auto px-4">
//           <h1 className="text-3xl font-bold">PUSPANJALI POST</h1>
//           <p className="text-blue-200">School Newspaper Since 2052 B.S.</p>
//         </div>
//       </header>

//       {/* Breaking News Ticker */}
//       <div className="bg-red-600 text-white py-2 px-4 overflow-hidden">
//         <div className="container mx-auto flex">
//           <span className="font-bold mr-3">LATEST:</span>
//           <div className="whitespace-nowrap animate-marquee">
//             {breakingNews.map((item, i) => (
//               <span key={i} className="mr-8">{item}</span>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <main className="container mx-auto px-4 py-6">
//         {/* Welcome Section */}
//         <section className="mb-8 bg-white p-6 rounded-lg shadow">
//           <h2 className="text-2xl font-bold mb-4">Welcome to Our School Newspaper</h2>
//           <p className="mb-4">
//             Stay updated with news, events and achievements from Puspanjali Secondary School.
//           </p>
//           <div className="flex gap-4">
//             <button className="bg-blue-700 text-white px-4 py-2 rounded">
//               Latest Edition
//             </button>
//             <button className="border border-blue-700 text-blue-700 px-4 py-2 rounded">
//               Past Issues
//             </button>
//           </div>
//         </section>

//         {/* Featured Story */}
//         <section className="mb-8">
//           <h2 className="text-2xl font-bold mb-4 border-b pb-2">Featured Story</h2>
//           <div className="bg-white rounded-lg shadow overflow-hidden">
//             <div className="md:flex">
//               <div className="md:w-1/2 bg-gray-200 h-64 flex items-center justify-center">
//                 <img src={featuredNews.image} alt="Featured story" className="w-full h-full object-cover" />
//               </div>
//               <div className="p-6 md:w-1/2">
//                 <h3 className="text-2xl font-bold mb-2">{featuredNews.title}</h3>
//                 <p className="text-gray-600 italic mb-4">{featuredNews.summary}</p>
//                 <p className="mb-4">{featuredNews.content}</p>
//                 <div className="text-sm text-gray-500">
//                   <span>By {featuredNews.author} | {featuredNews.date}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* News Sections */}
//         <div className="grid md:grid-cols-3 gap-6 mb-8">
//           {/* Academics */}
//           <div className="bg-white rounded-lg shadow">
//             <div className="bg-blue-700 text-white p-3 rounded-t-lg">
//               <h3 className="font-bold">Academics</h3>
//             </div>
//             <div className="p-4">
//               {news.academics.map((item, i) => (
//                 <div key={i} className="mb-4 pb-4 border-b last:border-0">
//                   <h4 className="font-bold mb-1">{item.title}</h4>
//                   <p className="text-sm mb-2">{item.summary}</p>
//                   <span className="text-xs text-gray-500">{item.date}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Sports */}
//           <div className="bg-white rounded-lg shadow">
//             <div className="bg-green-700 text-white p-3 rounded-t-lg">
//               <h3 className="font-bold">Sports</h3>
//             </div>
//             <div className="p-4">
//               {news.sports.map((item, i) => (
//                 <div key={i} className="mb-4 pb-4 border-b last:border-0">
//                   <h4 className="font-bold mb-1">{item.title}</h4>
//                   <p className="text-sm mb-2">{item.summary}</p>
//                   <span className="text-xs text-gray-500">{item.date}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Events */}
//           <div className="bg-white rounded-lg shadow">
//             <div className="bg-purple-700 text-white p-3 rounded-t-lg">
//               <h3 className="font-bold">Events</h3>
//             </div>
//             <div className="p-4">
//               {news.events.map((item, i) => (
//                 <div key={i} className="mb-4 pb-4 border-b last:border-0">
//                   <h4 className="font-bold mb-1">{item.title}</h4>
//                   <p className="text-sm mb-2">{item.summary}</p>
//                   <span className="text-xs text-gray-500">{item.date}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Student Section */}
//         <div className="grid md:grid-cols-2 gap-6 mb-8">
//           {/* Upcoming Events */}
//           <div>
//             <h2 className="text-2xl font-bold mb-4 border-b pb-2">Upcoming Events</h2>
//             <div className="bg-white rounded-lg shadow p-4">
//               {events.map((event, i) => (
//                 <div key={i} className="mb-4 pb-4 border-b last:border-0 last:mb-0">
//                   <h3 className="font-bold">{event.title}</h3>
//                   <p className="text-sm">
//                     {event.date} {event.time && `• ${event.time}`}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Student Achievements */}
//           <div>
//             <h2 className="text-2xl font-bold mb-4 border-b pb-2">Student Achievements</h2>
//             <div className="bg-white rounded-lg shadow p-4">
//               <ul className="space-y-3">
//                 {achievements.map((item, i) => (
//                   <li key={i} className="flex items-start">
//                     <span className="bg-blue-100 text-blue-800 rounded-full w-5 h-5 flex items-center justify-center mr-2 mt-1">
//                       {i+1}
//                     </span>
//                     <span>{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* Photo Gallery Preview */}
//         <section className="mb-8">
//           <h2 className="text-2xl font-bold mb-4 border-b pb-2">Photo Gallery</h2>
//           <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//             {[1,2,3,4,5,6].map(i => (
//               <div key={i} className="bg-gray-200 aspect-square rounded-lg overflow-hidden">
//                 <img 
//                   src={`/images/gallery-${i}.jpg`} 
//                   alt={`Gallery item ${i}`}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             ))}
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-white py-6">
//         <div className="container mx-auto px-4 text-center">
//           <p>© {new Date().getFullYear()} Puspanjali Post - School Newspaper</p>
//           <p className="text-gray-400 text-sm mt-2">
//             Published by Puspanjali Secondary School
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// }























// import { useState, useEffect } from 'react';
// // import Head from 'next/head';
// // import dynamic from 'next/dynamic';
// import Footer from '../components/Footer';

// // Lazy load components that aren't immediately needed
// // const BreakingNewsTicker = dynamic(() => import('../components/BreakingNewsTicker'), { ssr: false });
// // const ImageWithFallback = dynamic(() => import('../components/ImageWithFallback'));

// export default function Home() {
//   // State management for all content
//   const [featuredNews] = useState({
//     id: 'featured-1',
//     title: "Puspanjali Dominates Regional Science Olympiad",
//     subtitle: "Students Bring Home 5 Gold Medals in Historic Win",
//     date: "Ashad 28, 2081",
//     content: "Our school's science team achieved unprecedented success at the 45th Regional Science Olympiad, securing top honors in Physics, Chemistry, and Biology categories. The winning team comprised students from Classes 9-12 who demonstrated exceptional scientific acumen through rigorous theoretical and practical examinations.",
//     image: {
//       src: "/images/science-olympiad.jpg",
//       alt: "Puspanjali students holding gold medals at Science Olympiad",
//       width: 800,
//       height: 450
//     },
//     author: "Science Department",
//     category: "academics",
//     seoDescription: "Puspanjali Secondary School students win big at Regional Science Olympiad with 5 gold medals in Physics, Chemistry and Biology categories."
//   });

//   const [breakingNews] = useState([
//     {
//       id: 'breaking-1',
//       text: "Admissions open for 2082 session - Apply before Shrawan 15",
//       link: "/admissions-2082"
//     },
//     {
//       id: 'breaking-2',
//       text: "School to introduce Robotics Lab from next academic year",
//       link: "/robotics-lab"
//     },
//     {
//       id: 'breaking-3',
//       text: "Annual Sports Day scheduled for Bhadra 5-7",
//       link: "/sports-day"
//     }
//   ]);

//   const [newsCategories] = useState({
//     academics: [
//       {
//         id: 'academic-1',
//         title: "New CBSE Curriculum Implemented",
//         excerpt: "School adopts updated NCERT syllabus across all classes with focus on competency-based education",
//         date: "Jestha 15, 2081",
//         image: {
//           src: "/images/academics-1.jpg",
//           alt: "Students studying new curriculum",
//           width: 400,
//           height: 225
//         },
//         author: "Academic Committee",
//         category: "academics",
//         readTime: "2 min read",
//         link: "/new-cbse-curriculum"
//       },
//       {
//         id: 'academic-2',
//         title: "Class 12 Board Results: 98.7% Pass",
//         excerpt: "17 students score above 90% in science stream; school average rises by 5%",
//         date: "Baisakh 30, 2081",
//         image: {
//           src: "/images/academics-2.jpg",
//           alt: "Class 12 students celebrating results",
//           width: 400,
//           height: 225
//         },
//         author: "Examination Department",
//         category: "academics",
//         readTime: "3 min read",
//         link: "/class-12-results"
//       }
//     ],
//     sports: [
//       {
//         id: 'sports-1',
//         title: "Basketball Team Wins Inter-School Championship",
//         excerpt: "Under-19 team defeats St. Xavier's in thrilling final match 68-65",
//         date: "Chaitra 12, 2081",
//         image: {
//           src: "/images/sports-1.jpg",
//           alt: "Basketball team holding trophy",
//           width: 400,
//           height: 225
//         },
//         author: "Sports Department",
//         category: "sports",
//         readTime: "4 min read",
//         link: "/basketball-championship"
//       }
//     ],
//     events: [
//       {
//         id: 'events-1',
//         title: "Literary Fest Attracts 300+ Participants",
//         excerpt: "Three-day event featured debates, poetry recitals, and storytelling competitions",
//         date: "Falgun 28, 2081",
//         image: {
//           src: "/images/events-1.jpg",
//           alt: "Students performing at literary fest",
//           width: 400,
//           height: 225
//         },
//         author: "Cultural Committee",
//         category: "events",
//         readTime: "3 min read",
//         link: "/literary-fest"
//       }
//     ]
//   });

//   const [upcomingEvents] = useState([
//     {
//       id: 'event-1',
//       title: "Parents-Teacher Meeting",
//       date: "Shrawan 10, 2081",
//       time: "10:00 AM - 2:00 PM",
//       location: "School Auditorium",
//       category: "academic",
//       importance: "high",
//       link: "/ptm-shrawan"
//     },
//     {
//       id: 'event-2',
//       title: "Summer Vacation Begins",
//       date: "Shrawan 25, 2081",
//       time: "All Day",
//       category: "holiday",
//       importance: "medium"
//     },
//     {
//       id: 'event-3',
//       title: "New Academic Session Orientation",
//       date: "Bhadra 5, 2081",
//       time: "9:00 AM - 12:00 PM",
//       location: "School Ground",
//       category: "academic",
//       importance: "high",
//       link: "/orientation-2082"
//     }
//   ]);

//   const [highlights] = useState([
//     {
//       id: 'highlight-1',
//       title: "National Math Olympiad Winner",
//       student: "Aarav Patel (Class 10)",
//       image: {
//         src: "/images/highlight-1.jpg",
//         alt: "Aarav Patel with Math Olympiad medal",
//         width: 200,
//         height: 200
//       },
//       date: "Jestha 5, 2081",
//       link: "/math-olympiad-winner"
//     },
//     {
//       id: 'highlight-2',
//       title: "Coding Club International Qualifiers",
//       student: "Puspanjali Coding Club",
//       image: {
//         src: "/images/highlight-2.jpg",
//         alt: "Coding club members celebrating",
//         width: 200,
//         height: 200
//       },
//       date: "Jestha 18, 2081",
//       link: "/coding-club-qualifiers"
//     },
//     {
//       id: 'highlight-3',
//       title: "National Youth Festival Selection",
//       student: "School Choir",
//       image: {
//         src: "/images/highlight-3.jpg",
//         alt: "School choir performing",
//         width: 200,
//         height: 200
//       },
//       date: "Ashad 2, 2081",
//       link: "/choir-selection"
//     }
//   ]);

//   const [photoGallery] = useState([
//     {
//       id: 'gallery-1',
//       title: "Annual Day Performances",
//       caption: "Class 8 students performing traditional Nepali dance",
//       image: {
//         src: "/images/gallery-1.jpg",
//         alt: "Students performing traditional dance",
//         width: 300,
//         height: 200
//       },
//       date: "Chaitra 15, 2081"
//     },
//     {
//       id: 'gallery-2',
//       title: "Lab Inauguration",
//       caption: "Principal cutting ribbon for new chemistry lab",
//       image: {
//         src: "/images/gallery-2.jpg",
//         alt: "Principal inaugurating chemistry lab",
//         width: 300,
//         height: 200
//       },
//       date: "Baisakh 10, 2081"
//     },
//     {
//       id: 'gallery-3',
//       title: "Sports Day",
//       caption: "Students participating in relay race",
//       image: {
//         src: "/images/gallery-3.jpg",
//         alt: "Sports day relay race",
//         width: 300,
//         height: 200
//       },
//       date: "Falgun 28, 2081"
//     }
//   ]);

//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     handleResize();
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <>
//       <Head>
//         <title>Puspanjali Post - Official School Newspaper | Latest News & Updates</title>
//         <meta name="description" content="Stay updated with the latest news, events, and achievements from Puspanjali Secondary School. Your premier source for academic, sports, and cultural updates." />
//         <meta name="keywords" content="Puspanjali, school newspaper, education news, Nepal school, academic updates, sports news" />
//         <meta name="viewport" content="width=device-width, initial-scale=1" />
//         <meta property="og:title" content="Puspanjali Post - Official School Newspaper" />
//         <meta property="og:description" content="Latest news and updates from Puspanjali Secondary School" />
//         <meta property="og:image" content="/images/og-image.jpg" />
//         <meta property="og:url" content="https://puspanjalipost.edu.np" />
//         <meta name="twitter:card" content="summary_large_image" />
//         <link rel="canonical" href="https://puspanjalipost.edu.np" />
//         <link rel="icon" href="/favicon.ico" />
//       </Head>

//       <div className="min-h-screen bg-gray-50 flex flex-col">
//         {/* Header with School Banner */}
//         <header className="bg-gradient-to-r from-blue-800 to-blue-600 text-white shadow-md">
//           <div className="container mx-auto px-4 py-4">
//             <div className="flex flex-col md:flex-row justify-between items-center">
//               <div className="mb-4 md:mb-0 text-center md:text-left">
//                 <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
//                   <a href="/" className="hover:text-blue-200 transition-colors">PUSPANJALI POST</a>
//                 </h1>
//                 <p className="text-blue-100 mt-1 text-sm md:text-base">
//                   The Voice of Puspanjali Secondary School Since 2052 B.S.
//                 </p>
//               </div>
//               <div className="text-xs md:text-sm text-blue-100 text-center md:text-right">
//                 <p>Vol. 32, No. 12</p>
//                 <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
//                 <p className="mt-1">Nursery to Class 12 | CBSE Affiliated</p>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Breaking News Ticker - Lazy loaded */}
//         <BreakingNewsTicker items={breakingNews} />

//         {/* Main Content */}
//         <main className="flex-grow container mx-auto px-4 py-6">
//           {/* Welcome Message */}
//           <section className="mb-10 bg-white rounded-xl shadow-md overflow-hidden">
//             <div className="p-6 md:p-8">
//               <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">Welcome to Puspanjali Post</h2>
//               <div className="md:flex items-start">
//                 <div className="md:w-2/3 md:pr-6">
//                   <p className="text-gray-700 mb-6 leading-relaxed">
//                     Your premier source for all news and updates from Puspanjali Secondary School. 
//                     Stay informed about academic achievements, sports victories, cultural events, 
//                     and everything happening in our vibrant school community.
//                   </p>
//                   <div className="flex flex-wrap gap-4">
//                     <a 
//                       href="/latest-edition" 
//                       className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition duration-200 inline-block"
//                       aria-label="View the latest edition"
//                     >
//                       Latest Edition
//                     </a>
//                     <a 
//                       href="/archives" 
//                       className="border border-blue-700 text-blue-700 hover:bg-blue-50 px-4 py-2 rounded-lg transition duration-200 inline-block"
//                       aria-label="Browse previous issues"
//                     >
//                       Previous Issues
//                     </a>
//                   </div>
//                 </div>
//                 <div className="hidden md:block md:w-1/3 bg-blue-50 p-4 rounded-lg border border-blue-200">
//                   <h3 className="font-bold text-blue-800 mb-2">Quick Links</h3>
//                   <ul className="space-y-2">
//                     <li>
//                       <a href="/academic-calendar" className="text-blue-700 hover:underline flex items-center">
//                         <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
//                         </svg>
//                         Academic Calendar
//                       </a>
//                     </li>
//                     <li>
//                       <a href="/syllabus" className="text-blue-700 hover:underline flex items-center">
//                         <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
//                         </svg>
//                         Download Syllabus
//                       </a>
//                     </li>
//                     <li>
//                       <a href="/contact" className="text-blue-700 hover:underline flex items-center">
//                         <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
//                         </svg>
//                         Contact Editorial Team
//                       </a>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Featured News */}
//           <section className="mb-10" aria-labelledby="featured-news-heading">
//             <h2 id="featured-news-heading" className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-200">
//               Featured Story
//             </h2>
//             <article className="bg-white rounded-xl shadow-md overflow-hidden">
//               <div className="md:flex">
//                 <div className="md:w-1/2 relative">
//                   <div className="aspect-w-16 aspect-h-9 bg-gray-200 flex items-center justify-center">
//                     <ImageWithFallback
//                       src={featuredNews.image.src}
//                       alt={featuredNews.image.alt}
//                       width={featuredNews.image.width}
//                       height={featuredNews.image.height}
//                       className="object-cover w-full h-full"
//                       fallbackSrc="/images/default-news.jpg"
//                     />
//                   </div>
//                   <span className="absolute top-4 left-4 bg-blue-800 text-white text-xs px-2 py-1 rounded-full">
//                     {featuredNews.category.toUpperCase()}
//                   </span>
//                 </div>
//                 <div className="p-6 md:p-8 md:w-1/2">
//                   <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-3">
//                     EXCLUSIVE
//                   </span>
//                   <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
//                     <a href={`/news/${featuredNews.id}`} className="hover:text-blue-700 transition-colors">
//                       {featuredNews.title}
//                     </a>
//                   </h3>
//                   <p className="text-lg text-gray-600 italic mb-4">{featuredNews.subtitle}</p>
//                   <p className="text-gray-700 mb-6">{featuredNews.content}</p>
//                   <div className="flex justify-between items-center text-sm text-gray-500">
//                     <span>By {featuredNews.author}</span>
//                     <span>{featuredNews.date}</span>
//                   </div>
//                   <a 
//                     href={`/news/${featuredNews.id}`} 
//                     className="mt-4 inline-block text-blue-700 hover:underline font-medium"
//                     aria-label={`Read more about ${featuredNews.title}`}
//                   >
//                     Read Full Story →
//                   </a>
//                 </div>
//               </div>
//             </article>
//           </section>

//           {/* Top Articles */}
//           <section className="mb-10" aria-labelledby="top-articles-heading">
//             <div className="flex justify-between items-center mb-6 pb-2 border-b-2 border-blue-200">
//               <h2 id="top-articles-heading" className="text-2xl font-bold text-gray-800">
//                 Top Articles
//               </h2>
//               <a href="/all-articles" className="text-blue-700 hover:underline text-sm md:text-base">
//                 View All Articles →
//               </a>
//             </div>
//             <div className="grid md:grid-cols-3 gap-6">
//               {newsCategories.academics.concat(newsCategories.sports, newsCategories.events)
//                 .slice(0, 3).map(article => (
//                 <article key={article.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-200">
//                   <div className="aspect-w-16 aspect-h-9 bg-gray-200 relative">
//                     <ImageWithFallback
//                       src={article.image.src}
//                       alt={article.image.alt}
//                       width={article.image.width}
//                       height={article.image.height}
//                       className="object-cover w-full h-full"
//                       fallbackSrc="/images/default-news.jpg"
//                     />
//                     <span className="absolute top-2 left-2 bg-blue-800 text-white text-xs px-2 py-1 rounded-full">
//                       {article.category.toUpperCase()}
//                     </span>
//                   </div>
//                   <div className="p-6">
//                     <h3 className="text-xl font-bold text-gray-800 mb-2 hover:text-blue-700 transition-colors">
//                       <a href={article.link}>{article.title}</a>
//                     </h3>
//                     <p className="text-gray-600 mb-4">{article.excerpt}</p>
//                     <div className="flex justify-between items-center text-sm">
//                       <span className="text-gray-500">{article.date}</span>
//                       <span className="text-gray-500">{article.readTime}</span>
//                     </div>
//                     <a 
//                       href={article.link} 
//                       className="mt-4 inline-block text-blue-700 hover:underline"
//                       aria-label={`Read more about ${article.title}`}
//                     >
//                       Read More →
//                     </a>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </section>

//           {/* Upcoming Events & Highlights */}
//           <div className="grid md:grid-cols-2 gap-8 mb-10">
//             {/* Upcoming Events */}
//             <section aria-labelledby="upcoming-events-heading">
//               <div className="flex justify-between items-center mb-6 pb-2 border-b-2 border-blue-200">
//                 <h2 id="upcoming-events-heading" className="text-2xl font-bold text-gray-800">
//                   Upcoming Events
//                 </h2>
//                 <a href="/events-calendar" className="text-blue-700 hover:underline text-sm md:text-base">
//                   Full Calendar →
//                 </a>
//               </div>
//               <div className="space-y-4">
//                 {upcomingEvents.map(event => (
//                   <article 
//                     key={event.id} 
//                     className={`p-4 rounded-lg ${event.category === 'academic' ? 'bg-blue-50 border-l-4 border-blue-600' : 'bg-yellow-50 border-l-4 border-yellow-500'} hover:shadow-md transition duration-200`}
//                   >
//                     <h3 className="text-lg font-semibold text-gray-800 mb-1">
//                       {event.link ? (
//                         <a href={event.link} className="hover:text-blue-700 transition-colors">
//                           {event.title}
//                         </a>
//                       ) : (
//                         event.title
//                       )}
//                     </h3>
//                     <div className="flex items-center text-gray-600 text-sm mb-1">
//                       <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
//                       </svg>
//                       <span>{event.date} • {event.time}</span>
//                     </div>
//                     {event.location && (
//                       <div className="flex items-center text-gray-600 text-sm">
//                         <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                         </svg>
//                         <span>{event.location}</span>
//                       </div>
//                     )}
//                   </article>
//                 ))}
//               </div>
//             </section>

//             {/* Highlights */}
//             <section aria-labelledby="highlights-heading">
//               <div className="flex justify-between items-center mb-6 pb-2 border-b-2 border-blue-200">
//                 <h2 id="highlights-heading" className="text-2xl font-bold text-gray-800">
//                   Recent Highlights
//                 </h2>
//                 <a href="/achievements" className="text-blue-700 hover:underline text-sm md:text-base">
//                   See All →
//                 </a>
//               </div>
//               <div className="grid gap-4">
//                 {highlights.map(highlight => (
//                   <article 
//                     key={highlight.id} 
//                     className="flex items-center bg-white rounded-lg shadow-sm p-3 hover:shadow-md transition duration-200"
//                   >
//                     <div className="w-16 h-16 bg-gray-200 rounded-full flex-shrink-0 overflow-hidden relative">
//                       <ImageWithFallback
//                         src={highlight.image.src}
//                         alt={highlight.image.alt}
//                         width={highlight.image.width}
//                         height={highlight.image.height}
//                         className="object-cover w-full h-full"
//                         fallbackSrc="/images/default-profile.jpg"
//                       />
//                     </div>
//                     <div className="ml-4">
//                       <h3 className="font-semibold text-gray-800 hover:text-blue-700 transition-colors">
//                         <a href={highlight.link}>{highlight.title}</a>
//                       </h3>
//                       <p className="text-sm text-gray-600 mb-1">{highlight.student}</p>
//                       <p className="text-xs text-gray-500">{highlight.date}</p>
//                     </div>
//                   </article>
//                 ))}
//               </div>
//             </section>
//           </div>

//           {/* News Categories */}
//           <section className="mb-10" aria-labelledby="news-categories-heading">
//             <h2 id="news-categories-heading" className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-200">
//               News Categories
//             </h2>
//             <div className="grid md:grid-cols-3 gap-6">
//               {/* Academics */}
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-blue-700 text-white p-4">
//                   <h3 className="text-xl font-bold">Academics</h3>
//                 </div>
//                 <div className="p-4">
//                   {newsCategories.academics.map(article => (
//                     <article key={article.id} className="mb-4 pb-4 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                       <h4 className="font-semibold text-gray-800 mb-1 hover:text-blue-700 transition-colors">
//                         <a href={article.link}>{article.title}</a>
//                       </h4>
//                       <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
//                       <div className="flex justify-between items-center text-xs text-gray-500">
//                         <span>{article.date}</span>
//                         <a href={article.link} className="text-blue-700 hover:underline">
//                           Read
//                         </a>
//                       </div>
//                     </article>
//                   ))}
//                   <a 
//                     href="/academics" 
//                     className="mt-4 inline-block text-blue-700 hover:underline text-sm font-medium"
//                     aria-label="View all academic news"
//                   >
//                     View All Academic News →
//                   </a>
//                 </div>
//               </div>

//               {/* Sports */}
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-green-700 text-white p-4">
//                   <h3 className="text-xl font-bold">Sports</h3>
//                 </div>
//                 <div className="p-4">
//                   {newsCategories.sports.map(article => (
//                     <article key={article.id} className="mb-4 pb-4 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                       <h4 className="font-semibold text-gray-800 mb-1 hover:text-green-700 transition-colors">
//                         <a href={article.link}>{article.title}</a>
//                       </h4>
//                       <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
//                       <div className="flex justify-between items-center text-xs text-gray-500">
//                         <span>{article.date}</span>
//                         <a href={article.link} className="text-green-700 hover:underline">
//                           Read
//                         </a>
//                       </div>
//                     </article>
//                   ))}
//                   <div className="mt-4 bg-green-50 p-3 rounded-lg">
//                     <h4 className="font-semibold text-green-800 mb-2">Upcoming Matches</h4>
//                     <ul className="space-y-2 text-sm">
//                       <li className="flex items-center">
//                         <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
//                         <span>Volleyball: vs Gyanodaya (Jestha 25)</span>
//                       </li>
//                       <li className="flex items-center">
//                         <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
//                         <span>Cricket: Tournament begins Ashad 5</span>
//                       </li>
//                     </ul>
//                   </div>
//                   <a 
//                     href="/sports" 
//                     className="mt-4 inline-block text-green-700 hover:underline text-sm font-medium"
//                     aria-label="View all sports news"
//                   >
//                     View All Sports News →
//                   </a>
//                 </div>
//               </div>

//               {/* Events */}
//               <div className="bg-white rounded-xl shadow-md overflow-hidden">
//                 <div className="bg-purple-700 text-white p-4">
//                   <h3 className="text-xl font-bold">Events</h3>
//                 </div>
//                 <div className="p-4">
//                   {newsCategories.events.map(article => (
//                     <article key={article.id} className="mb-4 pb-4 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                       <h4 className="font-semibold text-gray-800 mb-1 hover:text-purple-700 transition-colors">
//                         <a href={article.link}>{article.title}</a>
//                       </h4>
//                       <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
//                       <div className="flex justify-between items-center text-xs text-gray-500">
//                         <span>{article.date}</span>
//                         <a href={article.link} className="text-purple-700 hover:underline">
//                           Read
//                         </a>
//                       </div>
//                     </article>
//                   ))}
//                   <div className="mt-4">
//                     <h4 className="font-semibold text-gray-800 mb-3">Photo Gallery</h4>
//                     <div className="grid grid-cols-3 gap-2">
//                       {photoGallery.slice(0, 3).map(photo => (
//                         <a 
//                           key={photo.id} 
//                           href="/gallery" 
//                           className="aspect-square bg-gray-200 rounded overflow-hidden relative"
//                           aria-label={`View ${photo.title}`}
//                         >
//                           <ImageWithFallback
//                             src={photo.image.src}
//                             alt={photo.image.alt}
//                             width={photo.image.width}
//                             height={photo.image.height}
//                             className="object-cover w-full h-full hover:scale-105 transition-transform"
//                             fallbackSrc="/images/default-gallery.jpg"
//                           />
//                         </a>
//                       ))}
//                     </div>
//                     <a 
//                       href="/gallery" 
//                       className="mt-3 inline-block text-purple-700 hover:underline text-sm font-medium"
//                       aria-label="View full photo gallery"
//                     >
//                       View Full Gallery →
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Principal's Message */}
//           <section className="mb-10 bg-white rounded-xl shadow-md overflow-hidden">
//             <div className="p-6 md:p-8">
//               <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-200">
//                 From the Principal's Desk
//               </h2>
//               <div className="flex flex-col md:flex-row gap-6">
//                 <div className="w-full md:w-1/4 flex justify-center">
//                   <div className="w-32 h-32 md:w-48 md:h-48 bg-gray-200 rounded-full overflow-hidden relative">
//                     <ImageWithFallback
//                       src="/images/principal.jpg"
//                       alt="Principal Hari Prasad Sharma"
//                       width={200}
//                       height={200}
//                       className="object-cover w-full h-full"
//                       fallbackSrc="/images/default-profile.jpg"
//                     />
//                   </div>
//                 </div>
//                 <div className="w-full md:w-3/4">
//                   <blockquote className="italic text-gray-700 mb-6 text-lg leading-relaxed">
//                     "As we complete another successful academic year, I'm filled with pride seeing our students excel in diverse fields. Our focus on holistic education continues to yield outstanding results in academics, sports, and cultural activities."
//                   </blockquote>
//                   <div>
//                     <p className="font-bold text-gray-800">Mr. Hari Prasad Sharma</p>
//                     <p className="text-gray-600">Principal, Puspanjali Secondary School</p>
//                     <a 
//                       href="/principal-message" 
//                       className="mt-4 inline-block text-blue-700 hover:underline"
//                       aria-label="Read full message from principal"
//                     >
//                       Read Full Message →
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </main>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </>
//   );
// }














// import { useState } from 'react';
// import Footer from '../components/Footer';

// export default function Home() {
//   const [featuredNews] = useState({
//     title: "Puspanjali Dominates Regional Science Olympiad",
//     subtitle: "Students Bring Home 5 Gold Medals in Historic Win",
//     date: "Ashad 28, 2081",
//     content: "Our school's science team achieved unprecedented success at the 45th Regional Science Olympiad, securing top honors in Physics, Chemistry, and Biology categories. The winning team comprised students from Classes 9-12 who demonstrated exceptional scientific acumen through rigorous theoretical and practical examinations.",
//     image: "/science-olympiad.jpg",
//     author: "Science Department"
//   });

//   const [breakingNews] = useState([
//     "Admissions open for 2082 session - Apply before Shrawan 15",
//     "School to introduce Robotics Lab from next academic year",
//     "Annual Sports Day scheduled for Bhadra 5-7"
//   ]);

//   const [newsCategories] = useState({
//     academics: [
//       {
//         id: 1,
//         title: "New CBSE Curriculum Implemented",
//         excerpt: "School adopts updated NCERT syllabus across all classes with focus on competency-based education",
//         date: "Jestha 15, 2081",
//         image: "/academics-1.jpg"
//       },
//       {
//         id: 2,
//         title: "Class 12 Board Results: 98.7% Pass",
//         excerpt: "17 students score above 90% in science stream; school average rises by 5%",
//         date: "Baisakh 30, 2081",
//         image: "/academics-2.jpg"
//       }
//     ],
//     sports: [
//       {
//         id: 3,
//         title: "Basketball Team Wins Inter-School Championship",
//         excerpt: "Under-19 team defeats St. Xavier's in thrilling final match 68-65",
//         date: "Chaitra 12, 2081",
//         image: "/sports-1.jpg"
//       }
//     ],
//     events: [
//       {
//         id: 4,
//         title: "Literary Fest Attracts 300+ Participants",
//         excerpt: "Three-day event featured debates, poetry recitals, and storytelling competitions",
//         date: "Falgun 28, 2081",
//         image: "/events-1.jpg"
//       }
//     ]
//   });

//   const [upcomingEvents] = useState([
//     {
//       id: 1,
//       title: "Parents-Teacher Meeting",
//       date: "Shrawan 10, 2081",
//       time: "10:00 AM - 2:00 PM",
//       category: "academic"
//     },
//     {
//       id: 2,
//       title: "Summer Vacation Begins",
//       date: "Shrawan 25, 2081",
//       time: "All Day",
//       category: "holiday"
//     },
//     {
//       id: 3,
//       title: "New Academic Session Orientation",
//       date: "Bhadra 5, 2081",
//       time: "9:00 AM - 12:00 PM",
//       category: "academic"
//     }
//   ]);

//   const [highlights] = useState([
//     {
//       id: 1,
//       title: "National Math Olympiad Winner",
//       student: "Aarav Patel (Class 10)",
//       image: "/highlight-1.jpg"
//     },
//     {
//       id: 2,
//       title: "Coding Club International Qualifiers",
//       student: "Puspanjali Coding Club",
//       image: "/highlight-2.jpg"
//     },
//     {
//       id: 3,
//       title: "National Youth Festival Selection",
//       student: "School Choir",
//       image: "/highlight-3.jpg"
//     }
//   ]);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header with School Banner */}
//       <header className="bg-gradient-to-r from-blue-800 to-blue-600 text-white">
//         <div className="container mx-auto px-4 py-6">
//           <div className="flex flex-col md:flex-row justify-between items-center">
//             <div className="mb-4 md:mb-0">
//               <h1 className="text-3xl md:text-4xl font-bold">PUSPANJALI POST</h1>
//               <p className="text-blue-100 mt-1">The Voice of Puspanjali Secondary School Since 2052 B.S.</p>
//             </div>
//             <div className="text-sm text-blue-100 text-center md:text-right">
//               <p>Vol. 32, No. 12</p>
//               <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Breaking News Ticker */}
//       <div className="bg-red-600 text-white py-2 px-10">
//         <div className="container mx-auto flex items-center overflow-hidden">
//           <span className="font-bold mr-3 whitespace-nowrap">BREAKING:</span>
//           <div className="flex items-center animate-marquee whitespace-nowrap">
//             {breakingNews.map((news, index) => (
//               <span key={index} className="mr-8">{news} •</span>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <main className="container mx-auto px-4 py-8">
//         {/* Welcome Message */}
//         <section className="mb-12 bg-white rounded-xl shadow-md overflow-hidden">
//           <div className="p-6 md:p-8">
//             <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">Welcome to Puspanjali Post</h2>
//             <p className="text-gray-700 mb-6 leading-relaxed">
//               Your premier source for all news and updates from Puspanjali Secondary School. 
//               Stay informed about academic achievements, sports victories, cultural events, 
//               and everything happening in our vibrant school community.
//             </p>
//             <div className="flex flex-wrap gap-4">
//               <button className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition duration-200">
//                 Latest Edition
//               </button>
//               <button className="border border-blue-700 text-blue-700 hover:bg-blue-50 px-4 py-2 rounded-lg transition duration-200">
//                 Previous Issues
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* Featured News */}
//         <section className="mb-12">
//           <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-200">Featured Story</h2>
//           <div className="bg-white rounded-xl shadow-md overflow-hidden">
//             <div className="md:flex">
//               <div className="md:w-1/2 bg-gray-200 h-64 md:h-auto flex items-center justify-center">
//                 [Featured Image: {featuredNews.image}]
//               </div>
//               <div className="p-6 md:p-8 md:w-1/2">
//                 <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-3">EXCLUSIVE</span>
//                 <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">{featuredNews.title}</h3>
//                 <p className="text-lg text-gray-600 italic mb-4">{featuredNews.subtitle}</p>
//                 <p className="text-gray-700 mb-6">{featuredNews.content}</p>
//                 <div className="flex justify-between items-center text-sm text-gray-500">
//                   <span>By {featuredNews.author}</span>
//                   <span>{featuredNews.date}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Top Articles */}
//         <section className="mb-12">
//           <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-200">Top Articles</h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {newsCategories.academics.concat(newsCategories.sports, newsCategories.events)
//               .slice(0, 3).map(article => (
//               <div key={article.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-200">
//                 <div className="h-48 bg-gray-200 flex items-center justify-center">
//                   [Article Image: {article.image}]
//                 </div>
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold text-gray-800 mb-2">{article.title}</h3>
//                   <p className="text-gray-600 mb-4">{article.excerpt}</p>
//                   <div className="flex justify-between items-center text-sm">
//                     <span className="text-gray-500">{article.date}</span>
//                     <button className="text-blue-700 hover:underline">Read More →</button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Upcoming Events & Highlights */}
//         <div className="grid md:grid-cols-2 gap-8 mb-12">
//           {/* Upcoming Events */}
//           <section>
//             <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-200">Upcoming Events</h2>
//             <div className="space-y-4">
//               {upcomingEvents.map(event => (
//                 <div key={event.id} className={`p-4 rounded-lg ${event.category === 'academic' ? 'bg-blue-50 border-l-4 border-blue-600' : 'bg-yellow-50 border-l-4 border-yellow-500'}`}>
//                   <h3 className="text-lg font-semibold text-gray-800 mb-1">{event.title}</h3>
//                   <div className="flex items-center text-gray-600 text-sm">
//                     <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
//                     </svg>
//                     <span>{event.date} • {event.time}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <button className="mt-4 text-blue-700 hover:underline flex items-center">
//               View Full Calendar
//               <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
//               </svg>
//             </button>
//           </section>

//           {/* Highlights */}
//           <section>
//             <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-200">Recent Highlights</h2>
//             <div className="grid gap-4">
//               {highlights.map(highlight => (
//                 <div key={highlight.id} className="flex items-center bg-white rounded-lg shadow-sm p-3 hover:shadow-md transition duration-200">
//                   <div className="w-16 h-16 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center mr-4">
//                     [Photo]
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-800">{highlight.title}</h3>
//                     <p className="text-sm text-gray-600">{highlight.student}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <button className="mt-4 text-blue-700 hover:underline flex items-center">
//               See All Achievements
//               <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
//               </svg>
//             </button>
//           </section>
//         </div>

//         {/* News Categories */}
//         <section className="mb-12">
//           <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-200">News Categories</h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {/* Academics */}
//             <div className="bg-white rounded-xl shadow-md overflow-hidden">
//               <div className="bg-blue-700 text-white p-4">
//                 <h3 className="text-xl font-bold">Academics</h3>
//               </div>
//               <div className="p-4">
//                 {newsCategories.academics.map(article => (
//                   <div key={article.id} className="mb-4 pb-4 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                     <h4 className="font-semibold text-gray-800 mb-1">{article.title}</h4>
//                     <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
//                     <div className="flex justify-between items-center text-xs text-gray-500">
//                       <span>{article.date}</span>
//                       <button className="text-blue-700 hover:underline">Read</button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Sports */}
//             <div className="bg-white rounded-xl shadow-md overflow-hidden">
//               <div className="bg-green-700 text-white p-4">
//                 <h3 className="text-xl font-bold">Sports</h3>
//               </div>
//               <div className="p-4">
//                 {newsCategories.sports.map(article => (
//                   <div key={article.id} className="mb-4 pb-4 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                     <h4 className="font-semibold text-gray-800 mb-1">{article.title}</h4>
//                     <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
//                     <div className="flex justify-between items-center text-xs text-gray-500">
//                       <span>{article.date}</span>
//                       <button className="text-green-700 hover:underline">Read</button>
//                     </div>
//                   </div>
//                 ))}
//                 <div className="mt-4 bg-green-50 p-3 rounded-lg">
//                   <h4 className="font-semibold text-green-800 mb-2">Upcoming Matches</h4>
//                   <ul className="space-y-2 text-sm">
//                     <li className="flex items-center">
//                       <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
//                       <span>Volleyball: vs Gyanodaya (Jestha 25)</span>
//                     </li>
//                     <li className="flex items-center">
//                       <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
//                       <span>Cricket: Tournament begins Ashad 5</span>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>

//             {/* Events */}
//             <div className="bg-white rounded-xl shadow-md overflow-hidden">
//               <div className="bg-purple-700 text-white p-4">
//                 <h3 className="text-xl font-bold">Events</h3>
//               </div>
//               <div className="p-4">
//                 {newsCategories.events.map(article => (
//                   <div key={article.id} className="mb-4 pb-4 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
//                     <h4 className="font-semibold text-gray-800 mb-1">{article.title}</h4>
//                     <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
//                     <div className="flex justify-between items-center text-xs text-gray-500">
//                       <span>{article.date}</span>
//                       <button className="text-purple-700 hover:underline">Read</button>
//                     </div>
//                   </div>
//                 ))}
//                 <div className="mt-4">
//                   <h4 className="font-semibold text-gray-800 mb-3">Photo Gallery</h4>
//                   <div className="grid grid-cols-3 gap-2">
//                     {[1, 2, 3, 4, 5, 6].map(i => (
//                       <div key={i} className="aspect-square bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
//                         Photo {i}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// }