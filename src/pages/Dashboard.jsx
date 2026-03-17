import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import StatsCards from "../components/StatsCards";
import ActivityTable from "../components/ActivityTable";
import ChartsSection from "../components/ChartsSection";
import { FaBell, FaUserCircle } from "react-icons/fa";

function Dashboard() {

    const [open, setOpen] = useState(false);

    return (
        <div className="dashboard">

            <Sidebar />

            <div className="main">

                {/* Top Header */}
                <div className="header">

                    <input
                        className="searchBar"
                        type="text"
                        placeholder="Search properties, owners, tenants..."
                    />

                    <div className="headerRight">

                        <FaBell className="bellIcon" />

                        <div
                            className="adminProfile"
                            onClick={() => setOpen(!open)}
                        >
                            <FaUserCircle size={32} />

                            <div className="adminText">
                                <p>Admin User</p>
                                <span>Super Admin</span>
                            </div>
                        </div>

                        {open && (
                            <div className="dropdown">
                                <p>Profile</p>
                                <p>Settings</p>
                                <p className="logout">Logout</p>
                            </div>
                        )}
                    </div>

                </div>

                {/* Welcome Text */}
                <h1 className="welcome">
                    Welcome back, Admin 👋
                </h1>

                <p className="subtitle">
                    Here's what's happening with your properties today.
                </p>

                {/* Stats Cards - Horizontal Row */}
                <StatsCards />
                
                {/* Dashboard Sections */}
                <div className="dashboard-sections">
                    {/* Charts Section */}
                    <div className="charts-section">
                        <h2 className="section-title">Analytics Overview</h2>
                        <ChartsSection />
                    </div>

                    {/* Recent Activities Section */}
                    <div className="activities-section">
                        <h2 className="section-title">Recent Activities</h2>
                        <ActivityTable />
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;