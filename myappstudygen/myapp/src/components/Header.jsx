// import { useState } from "react";
// import { useNavigation } from "../App";

// // Simple icon components using SVG
// const Icons = {
//   Zap: () => (
//     <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//     </svg>
//   ),
//   BookOpen: () => (
//     <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
//     </svg>
//   ),
//   BarChart3: () => (
//     <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
//     </svg>
//   ),
//   Upload: () => (
//     <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
//     </svg>
//   ),
//   Brain: () => (
//     <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
//     </svg>
//   ),
//   User: () => (
//     <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//     </svg>
//   ),
//   Menu: () => (
//     <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//     </svg>
//   ),
//   X: () => (
//     <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//     </svg>
//   )
// };

// const Header = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const { currentPage, navigate } = useNavigation();

//   const navigation = [
//     { name: "Home", page: "home", icon: Icons.BookOpen },
//     { name: "Dashboard", page: "dashboard", icon: Icons.BarChart3 },
//     { name: "Upload", page: "upload", icon: Icons.Upload },
//     { name: "Study", page: "study", icon: Icons.Brain },
//     { name: "Genie", page: "genie", icon: Icons.Boo },
//   ];

//   const isActive = (page) => {
//     return currentPage === page;
//   };

//   const handleNavClick = (page) => {
//     navigate(page);
//     setMobileMenuOpen(false);
//   };

//   return (
//     <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
//       <div className="container flex h-16 max-w-screen-2xl items-center mx-auto px-4">
//         {/* Logo */}
//         <button 
//           onClick={() => navigate('home')} 
//           className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
//         >
//           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
//             <Icons.Zap />
//           </div>
//           <span className="hidden font-bold text-xl sm:inline-block text-gray-900">
//             StudyAI
//           </span>
//         </button>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center space-x-6 text-sm font-medium ml-10">
//           {navigation.map((item) => {
//             const Icon = item.icon;
//             return (
//               <button
//                 key={item.name}
//                 onClick={() => handleNavClick(item.page)}
//                 className={`flex items-center space-x-2 transition-colors hover:text-gray-900 px-3 py-2 rounded-md ${
//                   isActive(item.page)
//                     ? "text-gray-900 bg-gray-100"
//                     : "text-gray-600 hover:bg-gray-50"
//                 }`}
//               >
//                 <Icon />
//                 <span>{item.name}</span>
//               </button>
//             );
//           })}
//         </nav>

//         {/* Right side */}
//         <div className="ml-auto flex items-center space-x-4">
//           {/* Desktop User Button */}
//           <button 
//             onClick={() => navigate('profile')}
//             className="hidden md:flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
//           >
//             <Icons.User />
//             <span>Profile</span>
//           </button>

//           {/* Mobile menu button */}
//           <button
//             className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           >
//             {mobileMenuOpen ? <Icons.X /> : <Icons.Menu />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {mobileMenuOpen && (
//         <div className="md:hidden border-t bg-white">
//           <div className="container mx-auto px-4 space-y-1 py-4">
//             {navigation.map((item) => {
//               const Icon = item.icon;
//               return (
//                 <button
//                   key={item.name}
//                   onClick={() => handleNavClick(item.page)}
//                   className={`flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium transition-colors w-full text-left ${
//                     isActive(item.page)
//                       ? "bg-blue-50 text-blue-700"
//                       : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
//                   }`}
//                 >
//                   <Icon />
//                   <span>{item.name}</span>
//                 </button>
//               );
//             })}
//             <div className="border-t pt-4">
//               <button 
//                 onClick={() => handleNavClick('profile')}
//                 className="flex items-center space-x-2 w-full px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
//               >
//                 <Icons.User />
//                 <span>Profile</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;

import { useState } from "react";
import { useNavigation } from "../App";

// Simple icon components using SVG
const Icons = {
  Zap: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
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
  Upload: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
  ),
  Brain: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  User: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  ChevronDown: () => (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  ),
  Menu: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  X: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
};

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const { currentPage, navigate } = useNavigation();

  const navigation = [
    { name: "Home", page: "home", icon: Icons.BookOpen },
    { name: "Dashboard", page: "dashboard", icon: Icons.BarChart3 },
    { name: "Upload", page: "upload", icon: Icons.Upload },
    { name: "Study", page: "study", icon: Icons.Brain }
  ];

  const studyTools = [
    { name: "Genie", page: "genie", icon: Icons.BookOpen },
    { name: "Flashcards", page: "flashcards", icon: Icons.BookOpen },
    { name: "Quiz", page: "quiz", icon: Icons.BookOpen }
  ];

  const isActive = (page) => currentPage === page;

  const handleNavClick = (page) => {
    navigate(page);
    setMobileMenuOpen(false);
    setToolsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="container flex h-16 max-w-screen-2xl items-center mx-auto px-4">
        {/* Logo */}
        <button onClick={() => navigate("home")} className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Icons.Zap />
          </div>
          <span className="hidden font-bold text-xl sm:inline-block text-gray-900">
            StudyAI
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium ml-10">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.page)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                  isActive(item.page) ? "text-gray-900 bg-gray-100" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon />
                <span>{item.name}</span>
              </button>
            );
          })}

          {/* Dropdown: Study Tools */}
          <div className="relative">
            <button
              onClick={() => setToolsOpen(!toolsOpen)}
              className="flex items-center space-x-1 px-3 py-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            >
              <span>Study Tools</span>
              <Icons.ChevronDown />
            </button>
            {toolsOpen && (
              <div className="absolute mt-2 w-40 bg-white border rounded-md shadow-lg">
                {studyTools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.name}
                      onClick={() => handleNavClick(tool.page)}
                      className={`flex w-full items-center space-x-2 px-3 py-2 text-sm text-left ${
                        isActive(tool.page)
                          ? "bg-blue-50 text-blue-700"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      <Icon />
                      <span>{tool.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right side */}
        <div className="ml-auto flex items-center space-x-4">
          <button
            onClick={() => navigate("profile")}
            className="hidden md:flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            <Icons.User />
            <span>Profile</span>
          </button>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <Icons.X /> : <Icons.Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="container mx-auto px-4 space-y-1 py-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.page)}
                  className={`flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium w-full text-left ${
                    isActive(item.page)
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <Icon />
                  <span>{item.name}</span>
                </button>
              );
            })}

            {/* Mobile Study Tools */}
            <div className="border-t pt-2">
              {studyTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.name}
                    onClick={() => handleNavClick(tool.page)}
                    className={`flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium w-full text-left ${
                      isActive(tool.page)
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    <Icon />
                    <span>{tool.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Profile */}
            <div className="border-t pt-4">
              <button
                onClick={() => handleNavClick("profile")}
                className="flex items-center space-x-2 w-full px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                <Icons.User />
                <span>Profile</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

