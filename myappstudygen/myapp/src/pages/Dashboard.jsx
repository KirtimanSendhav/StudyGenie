import { useNavigation } from "../App";

// Simple icons
const Icons = {
  Upload: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
  ),
  Play: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15M9 10v4a2 2 0 002 2h2a2 2 0 002-2v-4M9 10V9a2 2 0 012-2h2a2 2 0 012 2v1.01" />
    </svg>
  ),
  Clock: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Target: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  BookOpen: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  BarChart3: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Calendar: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Award: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  )
};

export default function Dashboard() {
  const { navigate } = useNavigation();

  // Mock data
  const stats = [
    {
      title: "Study Streak",
      value: "12",
      unit: "days",
      icon: Icons.Target,
      description: "Keep it up!",
      trend: "+2 from last week",
      color: "text-orange-500"
    },
    {
      title: "Quiz Score",
      value: "87",
      unit: "%",
      icon: Icons.Target,
      description: "Average this week",
      trend: "+5% from last week",
      color: "text-green-500"
    },
    {
      title: "Study Time",
      value: "24",
      unit: "hrs",
      icon: Icons.Clock,
      description: "This week",
      trend: "+3 hrs from last week",
      color: "text-blue-500"
    },
    {
      title: "Materials",
      value: "15",
      unit: "docs",
      icon: Icons.BookOpen,
      description: "Uploaded",
      trend: "+3 new this week",
      color: "text-purple-500"
    }
  ];

  const subjectProgress = [
    { subject: "Physics", progress: 85, total: 120, completed: 102, color: "bg-blue-500" },
    { subject: "Mathematics", progress: 72, total: 95, completed: 68, color: "bg-green-500" },
    { subject: "Chemistry", progress: 91, total: 80, completed: 73, color: "bg-purple-500" },
    { subject: "Biology", progress: 64, total: 110, completed: 70, color: "bg-orange-500" },
    { subject: "English", progress: 78, total: 60, completed: 47, color: "bg-pink-500" }
  ];

  const recentActivity = [
    {
      title: "Thermodynamics Quiz",
      subject: "Physics",
      score: 85,
      time: "2 hours ago",
      type: "quiz"
    },
    {
      title: "Organic Chemistry Notes",
      subject: "Chemistry", 
      time: "5 hours ago",
      type: "upload"
    },
    {
      title: "Calculus Flashcards",
      subject: "Mathematics",
      time: "1 day ago",
      type: "study"
    },
    {
      title: "Cell Biology Quiz",
      subject: "Biology",
      score: 78,
      time: "2 days ago",
      type: "quiz"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back! Here's your learning progress overview.
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => navigate('upload')}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition-colors"
          >
            <Icons.Upload />
            Upload Material
          </button>
          <button
            onClick={() => navigate('study')}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            <Icons.Play />
            Continue Study
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-600">{stat.title}</h3>
                <Icon className={stat.color} />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {stat.value}
                <span className="text-sm font-normal text-gray-500 ml-1">
                  {stat.unit}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              <p className="text-xs text-green-600 mt-1">{stat.trend}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Subject Progress */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center mb-4">
              <Icons.BarChart3 className="text-gray-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Subject Progress</h2>
            </div>
            <p className="text-gray-600 text-sm mb-6">Your progress across different subjects</p>
            
            <div className="space-y-4">
              {subjectProgress.map((subject, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`h-3 w-3 rounded-full ${subject.color}`} />
                      <span className="font-medium text-gray-900">{subject.subject}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>{subject.completed}/{subject.total}</span>
                      <span>·</span>
                      <span>{subject.progress}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${subject.color}`}
                      style={{ width: `${subject.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Study Activity Heatmap */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center mb-4">
              <Icons.Calendar className="text-gray-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Study Activity Heatmap</h2>
            </div>
            <p className="text-gray-600 text-sm mb-6">Your daily study activity over the past month</p>
            
            {/* Simple heatmap representation */}
            <div className="space-y-2">
              <div className="grid grid-cols-8 gap-1 text-xs text-gray-500">
                <div></div>
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                  <div key={index} className="text-center">{day}</div>
                ))}
              </div>
              
              {[1, 2, 3, 4].map((week) => (
                <div key={week} className="grid grid-cols-8 gap-1">
                  <div className="text-xs text-gray-500 pr-2">W{week}</div>
                  {[1, 2, 3, 4, 2, 3, 1].map((intensity, dayIndex) => (
                    <div
                      key={dayIndex}
                      className={`h-4 w-4 rounded-sm border border-gray-200 ${
                        intensity === 0 ? 'bg-gray-100' :
                        intensity === 1 ? 'bg-blue-200' :
                        intensity === 2 ? 'bg-blue-400' :
                        intensity === 3 ? 'bg-blue-600' : 'bg-blue-800'
                      }`}
                      title={`Week ${week}, Day ${dayIndex + 1} - ${intensity} sessions`}
                    />
                  ))}
                </div>
              ))}
            </div>
            
            <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
              <span>Less</span>
              <div className="flex space-x-1">
                {[0, 1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`h-3 w-3 rounded-sm border border-gray-200 ${
                      level === 0 ? 'bg-gray-100' :
                      level === 1 ? 'bg-blue-200' :
                      level === 2 ? 'bg-blue-400' :
                      level === 3 ? 'bg-blue-600' : 'bg-blue-800'
                    }`}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`rounded-full p-1 ${
                    activity.type === 'quiz' ? 'bg-blue-100 text-blue-600' :
                    activity.type === 'upload' ? 'bg-green-100 text-green-600' :
                    'bg-purple-100 text-purple-600'
                  }`}>
                    <div className="w-3 h-3" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>{activity.subject}</span>
                      {activity.score && (
                        <>
                          <span>·</span>
                          <span className="text-green-600">{activity.score}%</span>
                        </>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All Activity →
            </button>
          </div>

          {/* Achievement */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg border border-gray-200">
            <div className="flex items-center mb-4">
              <Icons.Award className="text-yellow-500 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Achievement Unlocked!</h2>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-gray-900">Study Streak Master</h3>
              <p className="text-sm text-gray-600">
                You've maintained a 12-day study streak. Keep going!
              </p>
              <div className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                🔥 12 Day Streak
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
