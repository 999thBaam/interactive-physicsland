import React, { useState } from 'react';
import CampusMap from './components/CampusMap';
import SidePanel from './components/SidePanel';
import ProgressIndicator from './components/ProgressIndicator';
import { getBuildingById } from './data/campusData';
import { useProgress } from './hooks/useProgress';
import './App.css';

function App() {
  const [selectedBuildingId, setSelectedBuildingId] = useState(null);
  const {
    completedBuildings,
    markBuildingComplete,
    getDistrictProgress,
    getOverallProgress
  } = useProgress();

  const handleBuildingClick = (buildingId) => {
    setSelectedBuildingId(buildingId);
  };

  const handleClosePanel = () => {
    setSelectedBuildingId(null);
  };

  const selectedBuilding = selectedBuildingId
    ? getBuildingById(selectedBuildingId)
    : null;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-main">Interactive Physicsland</span>
            <span className="title-sub tech-label">Blueprint Engineering Campus</span>
          </h1>
          <div className="header-actions">
            <button
              className="blueprint-button"
              onClick={() => markBuildingComplete('kinematics')}
            >
              Demo: Complete Building
            </button>
          </div>
        </div>
      </header>

      {/* Progress Indicator */}
      <ProgressIndicator
        completedBuildings={completedBuildings}
        getDistrictProgress={getDistrictProgress}
        getOverallProgress={getOverallProgress}
      />

      {/* Campus Map */}
      <main className="app-main">
        <CampusMap
          onBuildingClick={handleBuildingClick}
          selectedBuilding={selectedBuildingId}
          completedBuildings={completedBuildings}
        />
      </main>

      {/* Side Panel */}
      {selectedBuilding && (
        <SidePanel
          building={selectedBuilding}
          onClose={handleClosePanel}
        />
      )}

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content tech-label">
          <span>Navigate • Learn • Master Physics</span>
          <span className="separator">|</span>
          <span>JEE Preparation Platform</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
