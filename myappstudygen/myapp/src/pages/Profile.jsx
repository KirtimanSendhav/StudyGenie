import { useState } from "react";

// Simple icons
const Icons = {
  User: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Settings: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Save: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
    </svg>
  ),
  Bell: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  BookOpen: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  )
};

export default function Profile() {
  const [userProfile, setUserProfile] = useState({
    name: "Siddharth Rawat",
    email: "siddharth@studyai.com",
    phone: "+91 98765 43210",
    timezone: "Asia/Kolkata",
    language: "english",
    studyReminders: true,
    emailNotifications: true,
    pushNotifications: false,
    weeklyReports: true,
    difficultyLevel: "intermediate",
    dailyGoal: "60",
    preferredStudyTime: "morning"
  });

  const [isEditing, setIsEditing] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const userStats = [
    { label: "Total Study Hours", value: "124" },
    { label: "Quizzes Completed", value: "89" },
    { label: "Materials Uploaded", value: "23" },
    { label: "Current Streak", value: "12 days" }
  ];

  const achievements = [
    { title: "Study Streak Master", description: "12 consecutive days", badge: "🔥" },
    { title: "Quiz Champion", description: "50+ quizzes completed", badge: "🏆" },
    { title: "Knowledge Seeker", description: "20+ materials uploaded", badge: "📚" },
    { title: "Early Bird", description: "Morning study sessions", badge: "🌅" }
  ];

  const handleInputChange = (field, value) => {
    setUserProfile(prev => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    console.log("Saving profile:", userProfile);
    setIsEditing(false);
    setHasUnsavedChanges(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setHasUnsavedChanges(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
          <p className="text-gray-600">
            Manage your account settings and study preferences
          </p>
        </div>
        <div className="flex space-x-2">
          {isEditing ? (
            <>
              <button 
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave} 
                disabled={!hasUnsavedChanges}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  hasUnsavedChanges 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Icons.Save />
                Save Changes
              </button>
            </>
          ) : (
            <button 
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <Icons.Settings />
              Edit Profile
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center mb-4">
              <Icons.User className="text-gray-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
            </div>
            <p className="text-gray-600 text-sm mb-6">
              Update your personal details and profile picture
            </p>

            {/* Avatar Section */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-semibold">
                {userProfile.name.split(" ").map(n => n[0]).join("")}
              </div>
              {isEditing && (
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                  📷 Change Photo
                </button>
              )}
            </div>

            {/* Form Fields */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border border-gray-300 rounded-lg ${
                    !isEditing ? 'bg-gray-50 text-gray-500' : 'bg-white'
                  }`}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  value={userProfile.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border border-gray-300 rounded-lg ${
                    !isEditing ? 'bg-gray-50 text-gray-500' : 'bg-white'
                  }`}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <input
                  type="text"
                  value={userProfile.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border border-gray-300 rounded-lg ${
                    !isEditing ? 'bg-gray-50 text-gray-500' : 'bg-white'
                  }`}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Timezone</label>
                <select
                  value={userProfile.timezone}
                  onChange={(e) => handleInputChange("timezone", e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border border-gray-300 rounded-lg ${
                    !isEditing ? 'bg-gray-50 text-gray-500' : 'bg-white'
                  }`}
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="America/New_York">America/New_York (EST)</option>
                  <option value="Europe/London">Europe/London (GMT)</option>
                  <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Study Preferences */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center mb-4">
              <Icons.BookOpen className="text-gray-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Study Preferences</h2>
            </div>
            <p className="text-gray-600 text-sm mb-6">
              Customize your learning experience
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Preferred Language</label>
                <select
                  value={userProfile.language}
                  onChange={(e) => handleInputChange("language", e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border border-gray-300 rounded-lg ${
                    !isEditing ? 'bg-gray-50 text-gray-500' : 'bg-white'
                  }`}
                >
                  <option value="english">English</option>
                  <option value="hindi">हिंदी (Hindi)</option>
                  <option value="marathi">मराठी (Marathi)</option>
                  <option value="bengali">বাংলা (Bengali)</option>
                  <option value="tamil">தமிழ் (Tamil)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Difficulty Level</label>
                <select
                  value={userProfile.difficultyLevel}
                  onChange={(e) => handleInputChange("difficultyLevel", e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border border-gray-300 rounded-lg ${
                    !isEditing ? 'bg-gray-50 text-gray-500' : 'bg-white'
                  }`}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center mb-4">
              <Icons.Bell className="text-gray-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Notification Settings</h2>
            </div>
            <p className="text-gray-600 text-sm mb-6">
              Control how you receive updates and reminders
            </p>

            <div className="space-y-4">
              {[
                { key: 'studyReminders', label: 'Study Reminders', description: 'Get reminded about your daily study goals' },
                { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive progress reports via email' },
                { key: 'pushNotifications', label: 'Push Notifications', description: 'Get instant notifications on your device' },
                { key: 'weeklyReports', label: 'Weekly Reports', description: 'Receive weekly progress summaries' }
              ].map((setting) => (
                <div key={setting.key} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">{setting.label}</label>
                    <p className="text-xs text-gray-500">{setting.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={userProfile[setting.key]}
                      onChange={(e) => handleInputChange(setting.key, e.target.checked)}
                      disabled={!isEditing}
                      className="sr-only peer"
                    />
                    <div className={`relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer ${
                      userProfile[setting.key] ? 'peer-checked:bg-blue-600' : ''
                    } ${!isEditing ? 'opacity-50' : ''}`}>
                      <div className={`absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-5 w-5 transition-all ${
                        userProfile[setting.key] ? 'translate-x-full border-white' : ''
                      }`}></div>
                    </div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Study Statistics */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">📊 Study Statistics</h2>
            <div className="space-y-4">
              {userStats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{stat.label}</span>
                  <span className="text-sm font-semibold text-gray-900">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">🏆 Recent Achievements</h2>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <span className="text-lg">{achievement.badge}</span>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-900">{achievement.title}</p>
                    <p className="text-xs text-gray-500">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">🔒 Security</h2>
            <div className="space-y-3">
              <button className="w-full text-left px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Change Password
              </button>
              <button className="w-full text-left px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Two-Factor Authentication
              </button>
              <button className="w-full text-left px-3 py-2 border border-red-300 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
