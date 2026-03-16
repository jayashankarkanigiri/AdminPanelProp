import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const tenants = [
    {
        id: 1,
        name: "Sarah Connor",
        phone: "+1 555-0201",
        email: "sarah@email.com",
        property: "Sunrise Apartments",
        room: "A-101",
        rent: "$1,200",
        checkIn: "Dec 1, 2024",
        status: "Active",
        emergencyContact: "John Connor (Son) - +1 555-0999"
    },
    {
        id: 2,
        name: "Mike Torres",
        phone: "+1 555-0202",
        email: "mike.t@email.com",
        property: "Ocean View Villa",
        room: "B-205",
        rent: "$2,500",
        checkIn: "Nov 15, 2024",
        status: "Active",
        emergencyContact: "Elena Torres (Wife) - +1 555-0888"
    },
    {
        id: 3,
        name: "Anna Bell",
        phone: "+1 555-0203",
        email: "anna.b@email.com",
        property: "Metro Loft",
        room: "C-304",
        rent: "$1,800",
        checkIn: "Jan 1, 2025",
        status: "Pending",
        emergencyContact: "David Bell (Brother) - +1 555-0777"
    },
    {
        id: 4,
        name: "Tom Hardy",
        phone: "+1 555-0204",
        email: "tom.h@email.com",
        property: "Green Residency",
        room: "D-412",
        rent: "$950",
        checkIn: "Oct 20, 2024",
        status: "Inactive",
        emergencyContact: "Sarah Hardy (Mother) - +1 555-0666"
    }
];

function Tenants() {

    const [selectedTenant, setSelectedTenant] = useState(null);

    const closeModal = () => setSelectedTenant(null);

    return (
        <div className="dashboard">
            <Sidebar />

            <div className="main">
                <Header />

                <div className="tenants-container">

                    <div className="tenants-header">
                        <div>
                            <h2 style={{ color: '#4c1d95' }}>Tenants</h2>
                            <p style={{ color: '#c084fc', marginBottom: '20px' }}>Manage tenants and leases</p>
                        </div>

                        <button className="add-tenant">+ Add Tenant</button>
                    </div>

                    <table className="tenants-table">
                        <thead>
                            <tr>
                                <th>Tenant</th>
                                <th>Phone</th>
                                <th>Property</th>
                                <th>Rent</th>
                                <th>Check-in</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tenants.map((tenant) => (
                                <tr key={tenant.id}>
                                    <td className="tenant-name">{tenant.name}</td>
                                    <td className="tenant-text">{tenant.phone}</td>
                                    <td className="tenant-text">{tenant.property}</td>
                                    <td className="tenant-rent">{tenant.rent}</td>
                                    <td className="tenant-text">{tenant.checkIn}</td>
                                    <td>
                                        <span className={`status ${tenant.status.toLowerCase()}`}>
                                            {tenant.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="view-btn" onClick={() => setSelectedTenant(tenant)}>View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

                {/* Modal View for Tenant Details */}
                {selectedTenant && (
                    <div className="modal-overlay" onClick={closeModal}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            
                            <div className="modal-header">
                                <h2>Tenant Profile</h2>
                                <button className="close-btn" onClick={closeModal}>&times;</button>
                            </div>

                            <div className="modal-body">
                                <div className="owner-profile-card">
                                    <div className="avatar-large" style={{ background: '#10b981' }}>
                                        {selectedTenant.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <h3 style={{ margin: "0 0 5px 0", color: "#065f46" }}>{selectedTenant.name}</h3>
                                        <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>{selectedTenant.email} • {selectedTenant.phone}</p>
                                        <span className={`status ${selectedTenant.status.toLowerCase()}`} style={{ display: 'inline-block', marginTop: '10px' }}>
                                            {selectedTenant.status}
                                        </span>
                                    </div>
                                </div>

                                <div style={{ marginTop: "25px" }}>
                                    <h4 style={{ color: "#065f46", marginBottom: "15px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
                                        Lease Information
                                    </h4>

                                    <div className="properties-list">
                                        <div className="property-card">
                                            <div style={{ fontWeight: '600', color: '#047857', marginBottom: '5px' }}>{selectedTenant.property}</div>
                                            
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginTop: '10px' }}>
                                                <span><strong style={{color: '#4b5563'}}>Room / Unit:</strong> {selectedTenant.room}</span>
                                                <span><strong style={{color: '#4b5563'}}>Rent:</strong> <span className="tenant-rent">{selectedTenant.rent}</span></span>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginTop: '10px' }}>
                                                <span><strong style={{color: '#4b5563'}}>Move-in Date:</strong> {selectedTenant.checkIn}</span>
                                            </div>
                                            <div style={{ fontSize: '13px', marginTop: '15px', borderTop: '1px dashed #d1d5db', paddingTop: '10px' }}>
                                                <strong style={{color: '#4b5563', display: 'block', marginBottom: '4px'}}>Emergency Contact:</strong>
                                                <span style={{ color: '#ef4444' }}>{selectedTenant.emergencyContact}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button className="modal-close-btn" onClick={closeModal}>Close</button>
                                <button className="modal-contact-btn" style={{ background: '#10b981', borderColor: '#10b981' }}>Message Tenant</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Tenants;
