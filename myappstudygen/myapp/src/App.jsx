import "./global.css";
import React, { createContext, useContext, useState } from "react";
// import { createRoot } from "react-dom/client";

// Import pages (will be converted to .jsx)
import Header from "./components/Header";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Study from "./pages/Study";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import Genie from "./pages/Genie";
import Flashcards from "./pages/Flashcard";
import Quiz from "./pages/Quiz";

// Navigation context for state-based routing
const NavigationContext = createContext();

const NavigationProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');
  
  const navigate = (page) => {
    setCurrentPage(page);
  };
  
  return (
    <NavigationContext.Provider value={{ currentPage,navigate}}>
      {children}
    </NavigationContext.Provider>
  );
};

const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
};

const Layout = ({ children }) => (
  <div className="min-h-screen bg-white">
    <Header />
    <main className="container mx-auto px-4 py-8 max-w-screen-2xl">
      {children}
    </main>
  </div>
);

const Router = () => {
  const { currentPage } = useNavigation();
  
  switch (currentPage) {
    case 'home':
      return (
        <>
          <Header />
          <Index />
        </>
      );
    case 'dashboard':
      return (
        <Layout>
          <Dashboard />
        </Layout>
      );
    case 'upload':
      return (
        <Layout>
          <Upload />
        </Layout>
      );
    case 'study':
      return (
        <Layout>
          <Study />
        </Layout>
      );
    case 'profile':
      return (
        <Layout>
          <Profile />
        </Layout>
      );
    case 'genie':
      return (
        <Layout>
          <Genie />
        </Layout>
      );
    case 'quiz':
      return (
        <Layout>
          <Quiz />
        </Layout>
      );
    case 'flashcards':
      return (
        <Layout>
          <Flashcards />
        </Layout>
      );
    default:
      return (
        <Layout>
          <NotFound />
        </Layout>
      );
  }
};

const App = () => (
  <NavigationProvider>
    <Router />
  </NavigationProvider>
);

// Export navigation hook for use in components
export { useNavigation };

// createRoot(document.getElementById("root")).render(<App />);
export default App;
