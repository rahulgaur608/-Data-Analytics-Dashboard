import React from 'react';
import { Search, Bell, Download, ChevronDown, X } from 'lucide-react';
import './TopBar.css';

const TopBar = ({ title, onDownloadClick, searchQuery, setSearchQuery }) => {
    return (
        <header className="topbar">
            <div className="topbar-left">
                <h2 className="page-title">{title}</h2>
            </div>

            <div className="topbar-right">
                <div className="search-wrapper">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search insights..."
                        className="search-input"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                        <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                            <X size={14} />
                        </button>
                    )}
                </div>

                <button className="action-btn" onClick={onDownloadClick}>
                    <Download size={20} />
                    <span className="btn-text">Export</span>
                </button>

                <div className="divider"></div>

                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>

                <div className="profile-menu">
                    <div className="avatar-small">JD</div>
                    <ChevronDown size={16} className="chevron" />
                </div>
            </div>
        </header>
    );
};

export default TopBar;
