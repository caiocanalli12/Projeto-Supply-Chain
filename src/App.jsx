import React from 'react';
import Header from './components/Header';
import DashboardSection from './components/DashboardSection';
import ArchitectureSection from './components/ArchitectureSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-primary-bg font-sans">
      {/* Outer container for horizontal padding and centering */}
      <div className="max-w-[1600px] mx-auto px-4 py-12 md:px-8 lg:px-16 flex flex-col space-y-16">

        {/* Header Section */}
        <div className="w-full">
          <Header />
        </div>

        {/* Dashboard Section - Always full width of container */}
        <main className="w-full space-y-16">
          <DashboardSection />
          <ArchitectureSection />
        </main>

        {/* Footer Section */}
        <div className="w-full border-t-2 border-military-green pt-8 pb-12">
          <Footer />
        </div>

      </div>
    </div>
  );
}

export default App;
