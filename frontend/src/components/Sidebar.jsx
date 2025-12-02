import React from 'react';
import { LayoutDashboard, PieChart, Upload, Settings, LogOut, FileText } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeTab, setActiveTab, onUploadClick }) => {
    const menuItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'analytics', icon: PieChart, label: 'Analytics' },
        { id: 'reports', icon: FileText, label: 'Reports' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-icon-small">
                    <div className="logo-inner"></div>
                </div>
                <span className="logo-text">Nexus</span>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section">
                    <p className="nav-label">MENU</p>
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(item.id)}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>

                <div className="nav-section">
                    <p className="nav-label">ACTIONS</p>
                    <button className="nav-item" onClick={onUploadClick}>
                        <Upload size={20} />
                        <span>Upload Data</span>
                    </button>
                    <button className="nav-item">
                        <Settings size={20} />
                        <span>Settings</span>
                    </button>
                </div>
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item logout">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
