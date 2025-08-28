// Simple icons
const Icons = {
  Brain: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  Target: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  MessageSquare: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  BookOpen: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  Clock: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Zap: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )
};

export default function Study() {
  const studyModes = [
    {
      icon: Icons.Brain,
      title: "Flashcards",
      description: "Review key concepts with spaced repetition",
      count: "45 cards ready",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Icons.Target,
      title: "Practice Quiz",
      description: "Test your knowledge with AI-generated questions", 
      count: "12 quizzes available",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Icons.MessageSquare,
      title: "AI Tutor",
      description: "Get instant explanations and guidance from Genie",
      count: "Available 24/7",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: Icons.BookOpen,
      title: "Study Notes",
      description: "Review AI-generated summaries with Efficient ",
      count: "8 topics summarized", 
      color: "bg-orange-100 text-orange-600"
    }
  ];

  const recentTopics = [
    { subject: "Physics", topic: "Thermodynamics", progress: 85, due: "Review due today" },
    { subject: "Mathematics", topic: "Calculus", progress: 72, due: "Practice recommended" },
    { subject: "Chemistry", topic: "Organic Reactions", progress: 91, due: "Well mastered" },
    { subject: "Biology", topic: "Cell Biology", progress: 64, due: "Needs attention" }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Study Session</h1>
        <p className="text-gray-600 mt-2">
          Choose your preferred study method and continue learning
        </p>
      </div>

      {/* Study Mode Selection */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {studyModes.map((mode, index) => {
          const Icon = mode.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg mb-4 ${mode.color}`}>
                <Icon />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{mode.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{mode.description}</p>
              {/* <button className="btn btn-primary">{mode.title}</button> */}
            </div>
          );
        })}
      </div>

      {/* Continue Learning */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex items-center mb-4">
          <Icons.Clock className="text-gray-600 mr-2" />
          <h2 className="text-lg font-semibold text-gray-900">Continue Learning</h2>
        </div>
        <p className="text-gray-600 text-sm mb-6">
          Pick up where you left off or focus on topics that need attention
        </p>
        
        <div className="space-y-4">
          {recentTopics.map((topic, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h3 className="font-medium text-gray-900">{topic.topic}</h3>
                  <div className="inline-flex items-center rounded-full border border-gray-200 px-2 py-1 text-xs font-medium text-gray-600">
                    {topic.subject}
                  </div>
                </div>
                <p className="text-sm text-gray-600">{topic.due}</p>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${topic.progress}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-500">{topic.progress}%</span>
                </div>
              </div>
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                Study Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg border border-gray-200">
          <div className="flex items-center mb-4">
            <Icons.Zap className="text-blue-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Quick Review</h2>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Spend 10 minutes reviewing your weakest topics
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Start Quick Review
          </button>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-orange-50 p-6 rounded-lg border border-gray-200">
          <div className="flex items-center mb-4">
            <Icons.Target className="text-green-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Practice Test</h2>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Take a comprehensive test across all subjects
          </p>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors" >
            Start Practice Test
          </button>
        </div>
      </div>

      <div className="text-center p-6 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-600">
          💡 This page is a placeholder. Continue prompting to implement interactive study sessions, flashcard functionality, and AI tutoring features.
        </p>
      </div>
    </div>
  );
}
