import { useNavigation } from "../App";

// Simple icon components
const Icons = {
  Upload: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
  ),
  Brain: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  MessageSquare: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  BarChart3: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Globe: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  ),
  Zap: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ),
  Play: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15M9 10v4a2 2 0 002 2h2a2 2 0 002-2v-4M9 10V9a2 2 0 012-2h2a2 2 0 012 2v1.01" />
    </svg>
  )
};

export default function Index() {
  const { navigate } = useNavigation();

  const features = [
    {
      icon: Icons.Upload,
      title: "Smart Content Upload",
      description: "Upload PDFs, handwritten notes, or any study material. Our OCR technology extracts text instantly.",
      color: "text-blue-600"
    },
    {
      icon: Icons.Brain,
      title: "AI-Generated Quizzes",
      description: "Automatically generate personalized quizzes and flashcards from your study materials.",
      color: "text-green-600"
    },
    {
      icon: Icons.MessageSquare,
      title: "AI Tutor Assistant",
      description: "Get instant answers and explanations directly from your uploaded materials using AI technology.",
      color: "text-purple-600"
    },
    {
      icon: Icons.BarChart3,
      title: "Progress Tracking",
      description: "Monitor your learning journey with detailed analytics, study streaks, and knowledge heatmaps.",
      color: "text-orange-600"
    },
    {
      icon: Icons.Globe,
      title: "Multilingual Support",
      description: "Study in English, Hindi, Marathi, or your regional language with seamless translation.",
      color: "text-pink-600"
    },
    {
      icon: Icons.Zap,
      title: "Boost Efficiency",
      description: "Master concepts efficiently with scientifically-proven spaced repetition algorithms.",
      color: "text-blue-600"
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Upload Content",
      description: "Upload your study materials - PDFs, notes, textbooks, or handwritten content.",
      icon: Icons.Upload
    },
    {
      step: "02", 
      title: "AI Processing",
      description: "Our AI extracts key concepts, generates summaries, and creates study materials.",
      icon: Icons.Brain
    },
    {
      step: "03",
      title: "Interactive Learning",
      description: "Get personalized quizzes, flashcards, and AI tutoring based on your materials.",
      icon: Icons.MessageSquare
    },
    {
      step: "04",
      title: "Track Progress",
      description: "Monitor your progress, identify weak areas, and optimize your study strategy.",
      icon: Icons.BarChart3
    }
  ];

  const stats = [
    { label: "Study Materials Processed", value: "10K+" },
    { label: "Quizzes Generated", value: "50K+" },
    { label: "Languages Supported", value: "12+" },
    { label: "Student Success Rate", value: "94%" }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 py-20 lg:py-32">
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm">
              ⚡ Powered by Advanced AI
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
              Transform Your{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
                Learning Journey
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
              Turn any study material into interactive quizzes, flashcards, and personalized learning experiences. 
              Study smarter with AI-powered insights and multilingual support.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                onClick={() => navigate('upload')}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-3 text-white font-semibold hover:bg-blue-700 transition-colors"
              >
                <Icons.Upload />
                Start Learning
              </button>
              {/* <button
                onClick={() => navigate('dashboard')}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-8 py-3 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
              >
                <Icons.Play />
                View Demo
              </button> */}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to excel
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Comprehensive AI-powered tools designed to enhance your learning experience
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 mb-4 ${feature.color}`}>
                    <Icon />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How StudyAI Works
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              From upload to mastery in four simple steps
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white text-xl font-bold mb-4">
                      {step.step}
                    </div>
                    <div className="text-blue-600 mb-4">
                      <Icon />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 -right-4 w-8">
                      <Icons.ArrowRight />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Example Demo Flow */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                See It In Action
              </h2>
              <p className="text-lg text-gray-600">
                Example: Physics Chapter Study Flow
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Student uploads Physics Chapter PDF</h3>
                    <p className="text-gray-600 text-sm">Thermodynamics concepts and formulas</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white text-sm font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">AI generates 15 flashcards + 10 MCQs</h3>
                    <p className="text-gray-600 text-sm">Key concepts like heat transfer, entropy, and gas laws</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-white text-sm font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Student takes interactive quiz</h3>
                    <p className="text-gray-600 text-sm">Real-time feedback and difficulty adjustment</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-600 text-white text-sm font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Dashboard updates progress</h3>
                    <p className="text-gray-600 text-sm">AI tutor explains wrong answers in simple terms</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center text-white">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to revolutionize your studies?
            </h2>
            <p className="mt-4 text-lg opacity-90">
              Join thousands of students who are already learning smarter with StudyAI
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={() => navigate('upload')}
                className="inline-flex items-center gap-2 rounded-lg bg-white text-blue-600 px-8 py-3 font-semibold hover:bg-gray-100 transition-colors"
              >
                Get Started Free
                <Icons.ArrowRight />
              </button>
            </div>
            <p className="mt-4 text-sm opacity-75">
            Start Learning in minutes  &copy; Cyber Sniffers
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
