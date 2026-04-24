import React from 'react';
import './Sidebar.css';

function Sidebar() {
  return (
    <div className="sidebar-container">
      <div className="search-box">
        <input type="text" placeholder="Search potato farming tips..." />
      </div>
      <div className="nav-menu">
        <div className="menu-item active">Introduction</div>
        <div className="menu-item">Soil Preparation</div>
        <div className="menu-item">Irrigation Methods</div>
        <div className="menu-item pwa-manual-install" style={{ marginTop: '20px', borderTop: '1px solid var(--glass-border)', paddingTop: '15px', color: 'var(--primary-color)', fontWeight: 'bold' }}>
          📱 Install Expert App
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
