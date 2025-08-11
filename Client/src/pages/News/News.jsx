import  { useState, useEffect, useMemo } from 'react'
import Footer from '../../components/Footer'

export default function News() {

 const [searchQuery, setSearchQuery] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [breakingNews, setBreakingNews] = useState([]);
  const [currentTeacher, setCurrentTeacher] = useState(null);

  // Sample news data
  const featuredNews = [
    {
      id: 1,
      title: "School Wins Regional Science Fair",
      summary: "Our team's solar energy solution won first place at the competition.",
      content: "The team developed a portable solar-powered water purification system that can provide clean drinking water in disaster areas...",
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
      title: "New STEM Lab Opens",
      summary: "State-of-the-art facility will transform science education",
      content: "The new STEM lab features 3D printers, robotics equipment, and virtual reality stations...",
      author: "Rahul Verma",
      date: "May 18, 2023",
      category: "Academics",
      image: "/images/stemlabsopen.jpg",
      authorImage: "/images/priya.jpg",
      views: 189,
      isBreaking: false,
      publishedAt: new Date('2023-05-18T10:00:00'),
      expiresAt: new Date('2023-05-19T10:00:00')
    }
  ];

  const regularNews = [
    { 
      id: 3,
      title: "Debate Team Advances", 
      summary: "Students qualify for national championships", 
      date: "May 5, 2023", 
      image: "/images/DebateTeamAdvances.jpg",
      views: 95,
      category: "Academics",
      publishedAt: new Date('2023-05-05T14:00:00')
    },
    { 
      id: 4,
      title: "Basketball Team Wins Championship", 
      summary: "Varsity squad finishes undefeated season", 
      date: "May 12, 2023", 
      image: "/images/schoolbasketeteam.jpg",
      views: 210,
      category: "Sports",
      publishedAt: new Date('2023-05-12T20:00:00')
    }
  ];

  const upcomingEvents = [
    { 
      id: 5,
      title: "Spring Music Concert", 
      description: "Featuring orchestra performances", 
      date: "May 20, 2023", 
      time: "7:00 PM", 
      location: "School Auditorium",
      eventDate: new Date('2023-05-20T19:00:00')
    },
    { 
      id: 6,
      title: "Career Day", 
      description: "Meet professionals from various industries", 
      date: "May 25, 2023", 
      time: "9:00 AM", 
      location: "Gymnasium",
      eventDate: new Date('2023-05-25T09:00:00')
    }
  ];

  const teachers = [
    {
      id: 1,
      name: "Mr. Sharma",
      subject: "Physics",
      bio: "Specializes in making complex physics concepts accessible.",
      image: "/images/Sauresh.jpg",
      quote: "Physics is about understanding the universe."
    }
  ];

  // Combine all news articles
  const allArticles = [...featuredNews, ...regularNews];

  // Filter articles based on search
  const filteredArticles = useMemo(() => {
    return allArticles.filter(article => {
      return article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
             article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    }).sort((a, b) => b.publishedAt - a.publishedAt);
  }, [allArticles, searchQuery]);

  // Get latest 3 articles
  const latestArticles = useMemo(() => {
    return [...allArticles]
      .sort((a, b) => b.publishedAt - a.publishedAt)
      .slice(0, 3);
  }, [allArticles]);

  // Get most popular articles
  const popularArticles = useMemo(() => {
    return [...allArticles]
      .sort((a, b) => b.views - a.views)
      .slice(0, 3);
  }, [allArticles]);

  // Get upcoming events (next 2)
  const nextEvents = useMemo(() => {
    const now = new Date();
    return [...upcomingEvents]
      .filter(event => event.eventDate > now)
      .sort((a, b) => a.eventDate - b.eventDate)
      .slice(0, 2);
  }, [upcomingEvents]);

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
    }, 5000);

    return () => clearInterval(interval);
  }, [featuredNews.length]);

  // Set initial teacher
  useEffect(() => {
    setCurrentTeacher(teachers[0]);
  }, []);

  // Truncate text
  const truncateText = (text, length = 100) => {
    return text.length > length ? text.substring(0, length) + '...' : text;
  };


  return (
    <>
    
     <div className="container mx-auto px-4 py-8">
      {/* Breaking News Ticker */}
      {activeBreakingNews.length > 0 && (
        <div className="bg-red-600 text-white py-2 px-4 mb-6 rounded-lg">
          <div className="flex items-center">
            <span className="font-bold mr-3">BREAKING:</span>
            <div className="overflow-hidden">
              <div className="animate-marquee whitespace-nowrap">
                {activeBreakingNews.map((news) => (
                  <span key={news.id} className="mr-8">
                    {news.title} • 
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="mb-8 max-w-md mx-auto">
        <div className="relative">
          <input
            type="text"
            placeholder="Search news..."
            className="w-full px-4 py-2 rounded-full border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="absolute right-3 top-2 text-gray-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Featured Story */}
      <section className="mb-12">
        <div className="relative bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="relative h-80 md:h-96 w-full">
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
                      <h2 className="text-xl md:text-2xl font-bold text-white">
                        {story.isBreaking && (
                          <span className="bg-red-600 text-white text-xs md:text-sm px-2 py-1 rounded mr-2">
                            BREAKING
                          </span>
                        )}
                        Featured Story
                      </h2>
                    </div>
                  </div>
                  <div className="p-6 md:w-1/2">
                    <div className="flex items-center mb-3">
                      <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2 py-0.5 rounded">
                        {story.category}
                      </span>
                      <span className="ml-3 text-sm text-gray-500">{story.date}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold mb-3 text-gray-800">{story.title}</h3>
                    <p className="text-gray-600 italic mb-4">{story.summary}</p>
                    <p className="mb-4 text-gray-700">{truncateText(story.content)}</p>
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 overflow-hidden">
                        <img src={story.authorImage} alt={story.author} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">By {story.author}</p>
                      </div>
                      <button className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                        Read More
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
              />
            ))}
          </div>
        </div>
      </section>

      {/* News Sections */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {/* Latest News */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-indigo-200 text-indigo-900">
            Latest News
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {latestArticles.map((article) => (
              <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-indigo-100 text-indigo-800">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500">{article.date}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-gray-800">{article.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{truncateText(article.summary, 80)}</p>
                  <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-indigo-600 text-white p-4">
              <h3 className="font-bold text-lg flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Upcoming Events
              </h3>
            </div>
            <div className="p-4">
              {nextEvents.map((event) => (
                <div key={event.id} className="mb-4 pb-4 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
                  <h4 className="font-bold mb-1 text-gray-800">{event.title}</h4>
                  <p className="text-sm text-gray-600 mb-1">{event.date} • {event.time}</p>
                  <p className="text-xs text-gray-500">{event.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Popular News */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-indigo-600 text-white p-4">
              <h3 className="font-bold text-lg">Most Popular</h3>
            </div>
            <div className="p-4">
              {popularArticles.map((article, index) => (
                <div key={article.id} className="mb-3">
                  <div className="flex items-start">
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2 py-1 rounded mr-2">
                      {index + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-gray-800">{article.title}</h4>
                      <p className="text-xs text-gray-500">{article.views} views</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* All News */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-indigo-200 text-indigo-900">
          All News
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-40 bg-gray-200 overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-500">{article.date}</span>
                </div>
                <h3 className="text-lg font-bold mb-2 text-gray-800">{article.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{truncateText(article.summary, 80)}</p>
                <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>



<Footer />

    
    </>
  )
}
