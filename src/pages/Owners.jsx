import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
// import "./owners.css";

const owners = [
    {
        id: 1,
        initials: "JW",
        name: "James Wilson",
        phone: "+1 555-0101",
        email: "james@email.com",
        properties: 5,
        status: "Active",
        propertyDetails: [
            { name: "Sunrise Apartments", address: "123 Main St, NY", rent: "$1,200", tenants: 2 },
            { name: "Downtown Loft", address: "45 Broadway, NY", rent: "$2,800", tenants: 1 }
        ]
    },
    {
        id: 2,
        initials: "EZ",
        name: "Emily Zhang",
        phone: "+1 555-0102",
        email: "emily@email.com",
        properties: 3,
        status: "Pending",
        propertyDetails: [
            { name: "Ocean View Villa", address: "88 Beach Rd, CA", rent: "$4,500", tenants: 1 }
        ]
    },
    {
        id: 3,
        initials: "RC",
        name: "Robert Chen",
        phone: "+1 555-0103",
        email: "robert@email.com",
        properties: 8,
        status: "Active",
        propertyDetails: [
            { name: "Metro Loft", address: "200 City Center, TX", rent: "$1,800", tenants: 1 }
        ]
    },
    {
        id: 4,
        initials: "LP",
        name: "Lisa Park",
        phone: "+1 555-0104",
        email: "lisa@email.com",
        properties: 2,
        status: "Suspended",
        propertyDetails: [
            { name: "Green Residency", address: "45 Park Avenue, WA", rent: "$950", tenants: 1 }
        ]
    }
];

function Owners() {

    const [selectedOwner, setSelectedOwner] = useState(null);

    const closeModal = () => setSelectedOwner(null);

    return (
        <div className="dashboard">
            <Sidebar />

            <div className="main">
                <Header />

                <div className="owners-container">

                    <div className="owners-header">
                        <div>
                            <h2>Owners</h2>
                            <p>Manage property owners</p>
                        </div>

                        <button className="add-owner">+ Add Owner</button>
                    </div>

                    <table className="owners-table">
                        <thead>
                            <tr>
                                <th>Owner</th>
                                <th>Phone</th>
                                <th>Email</th>
                                <th>Properties</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {owners.map((owner) => (
                                <tr key={owner.id}>
                                    <td className="owner-cell">
                                        <div className="avatar">{owner.initials}</div>
                                        {owner.name}
                                    </td>

                                    <td>{owner.phone}</td>
                                    <td>{owner.email}</td>
                                    <td>{owner.properties}</td>

                                    <td>
                                        <span className={`status ${owner.status.toLowerCase()}`}>
                                            {owner.status}
                                        </span>
                                    </td>

                                    <td>
                                        <button className="edit">Edit</button>
                                        <button className="approve">Approve</button>
                                        <button className="suspend">Suspend</button>
                                        <button className="view-btn" onClick={() => setSelectedOwner(owner)}>View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

                {/* Modal View for Owner Details */}
                {selectedOwner && (
                    <div className="modal-overlay" onClick={closeModal}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            
                            <div className="modal-header">
                                <h2>Owner Details</h2>
                                <button className="close-btn" onClick={closeModal}>&times;</button>
                            </div>

                            <div className="modal-body">
                                <div className="owner-profile-card">
                                    <div className="avatar-large">{selectedOwner.initials}</div>
                                    <div>
                                        <h3 style={{ margin: "0 0 5px 0", color: "#4c1d95" }}>{selectedOwner.name}</h3>
                                        <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>{selectedOwner.email} • {selectedOwner.phone}</p>
                                        <span className={`status ${selectedOwner.status.toLowerCase()}`} style={{ display: 'inline-block', marginTop: '10px' }}>
                                            {selectedOwner.status}
                                        </span>
                                    </div>
                                </div>

                                <div style={{ marginTop: "25px" }}>
                                    <h4 style={{ color: "#4c1d95", marginBottom: "15px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
                                        Properties Owned ({selectedOwner.properties})
                                    </h4>

                                    {selectedOwner.propertyDetails && selectedOwner.propertyDetails.length > 0 ? (
                                        <div className="properties-list">
                                            {selectedOwner.propertyDetails.map((prop, idx) => (
                                                <div key={idx} className="property-card">
                                                    <div style={{ fontWeight: '600', color: '#5a32d6', marginBottom: '5px' }}>{prop.name}</div>
                                                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>{prop.address}</div>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                                                        <span><strong style={{color: '#4b5563'}}>Rent:</strong> {prop.rent}</span>
                                                        <span><strong style={{color: '#4b5563'}}>Tenants:</strong> {prop.tenants}</span>
                                                    </div>
                                                </div>
                                            ))}
                                            
                                            {selectedOwner.properties > selectedOwner.propertyDetails.length && (
                                                <div style={{ textAlign: "center", color: "#9ca3af", fontStyle: "italic", fontSize: "13px", marginTop: "10px" }}>
                                                    + {selectedOwner.properties - selectedOwner.propertyDetails.length} more properties not listed.
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <p style={{ color: "#9ca3af", fontSize: "14px" }}>No detailed property data available.</p>
                                    )}
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button className="modal-close-btn" onClick={closeModal}>Close</button>
                                <button className="modal-contact-btn">Message Owner</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Owners;