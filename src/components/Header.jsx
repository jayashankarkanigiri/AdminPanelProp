



import React, { useState } from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

function Header() {
    const [open, setOpen] = useState(false);

    return (
        <div className="headerContainer">

            {/* Top header: search + admin section */}
            <div className="headerTop">

                {/* Search bar */}
                <input
                    className="search"
                    placeholder="Search properties, owners, tenants..."
                />

                {/* Admin section: bell + user */}
                <div className="adminSection">

                    <FaBell className="bell" />

                    <div className="admin" onClick={() => setOpen(!open)}>
                        <FaUserCircle size={28} />
                        <div className="adminText">
                            <p>Admin User</p>
                            <span>Super Admin</span>
                        </div>
                    </div>

                    {open && (
                        <div className="dropdown">
                            <p>👤 Profile</p>
                            <p>⚙️ Settings</p>
                            <p className="logout">🚪 Logout</p>
                        </div>
                    )}

                </div>

            </div>

            {/* Divider line below header */}
            <div className="dividerLine"></div>

        </div>
    );
}

export default Header;