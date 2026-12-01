import React, { useState } from 'react';
import { PageId, Complaint } from './types/grievance';
import { SyntheticBanner } from './components/common/SyntheticBanner';
import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { ComplaintModal } from './components/common/ComplaintModal';
import { OverviewDashboard } from './components/pages/OverviewDashboard';
import { ComplaintsExplorer } from './components/pages/ComplaintsExplorer';
import { RepeatComplaintDetection } from './components/pages/RepeatComplaintDetection';
import { RootCauseIntelligence } from './components/pages/RootCauseIntelligence';
import { DistrictAnalytics } from './components/pages/DistrictAnalytics';
import { PreventiveRecommendations } from './components/pages/PreventiveRecommendations';
import { InterventionTracking } from './components/pages/InterventionTracking';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>('overview');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query.trim() && currentPage !== 'complaints') {
      setCurrentPage('complaints');
    }
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'overview':
        return (
          <OverviewDashboard
            onNavigate={(page) => setCurrentPage(page)}
            onSelectComplaint={(c) => setSelectedComplaint(c)}
          />
        );
      case 'complaints':
        return (
          <ComplaintsExplorer
            onSelectComplaint={(c) => setSelectedComplaint(c)}
            externalSearch={searchQuery}
          />
        );
      case 'repeat-detection':
        return (
          <RepeatComplaintDetection
            onSelectComplaint={(c) => setSelectedComplaint(c)}
          />
        );
      case 'root-causes':
        return <RootCauseIntelligence />;
      case 'district-analytics':
        return <DistrictAnalytics />;
      case 'recommendations':
        return <PreventiveRecommendations />;
      case 'interventions':
        return <InterventionTracking />;
      default:
        return (
          <OverviewDashboard
            onNavigate={(page) => setCurrentPage(page)}
            onSelectComplaint={(c) => setSelectedComplaint(c)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col font-sans">
      {/* Top Synthetic Environment Banner */}
      <SyntheticBanner />

      <div className="flex-1 flex overflow-hidden">
        {/* Professional Navigation Sidebar */}
        <Sidebar
          currentPage={currentPage}
          onSelectPage={(p) => setCurrentPage(p)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {/* Top Bar Header */}
          <Header
            currentPage={currentPage}
            onOpenMobile={() => setMobileOpen(true)}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onResetData={() => {
              setSearchQuery('');
              setCurrentPage('overview');
            }}
          />

          {/* Dynamic Page Body */}
          <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
            {renderActivePage()}
          </main>

          {/* Institutional Tech Footer */}
          <footer className="border-t border-navy-800/80 bg-navy-950 px-6 py-4 text-xs text-slate-400">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-300">GrievanceAI</span>
                <span>•</span>
                <span>PromptWars P1 Challenge: Grievance Root-Cause Intelligence</span>
              </div>
              <div className="text-[11px] text-slate-400 text-center sm:text-right">
                Synthetically simulated dataset for research evaluation. Not affiliated with live CM Helpline 181 systems.
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Drilldown Modal */}
      <ComplaintModal
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
      />
    </div>
  );
};

export default App;
