import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Sidebar.css'

const navigationItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard', path: '/dashboard' },
    { id: 'patients', icon: '👥', label: 'Patients', path: '/patients' },
    { id: 'analytics', icon: '📈', label: 'Analytics', path: '/analytics' },
    { id: 'reports', icon: '📄', label: 'Reports', path: '/reports' },
    { id: 'notifications', icon: '🔔', label: 'Notifications', path: '/notifications' },
    { id: 'settings', icon: '⚙️', label: 'Settings', path: '/settings' }
  ]
function Sidebar(){
    const navigate = useNavigate();
    const location = useLocation();
    const [activeSection, setActiveSection] = useState('dashboard')

    const handleNavigation = (item) => {
        setActiveSection(item.id);
        navigate(item.path);
    }

    // Update active section based on current path
    useEffect(() => {
        const currentPath = location.pathname;
        const currentItem = navigationItems.find(item => item.path === currentPath);
        if (currentItem) {
            setActiveSection(currentItem.id);
        }
    }, [location.pathname]);

    return(
        <aside className="sidebar">
          <div className="sidebar-header">
            <ul className="nav-list">
            {navigationItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button 
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleNavigation(item)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.label}</span>
              </button>
            </li>
          ))}
          </ul>
         </div>
        </aside>
    )
                        
}
export default Sidebar;