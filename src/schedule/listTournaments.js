import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

const TournamentList = ({ formData }) => {
    const [filter, setFilter] = useState('ongoing');
    const today = new Date().toISOString().split('T')[0];
    let navigate = useNavigate();
    const filteredTournaments = formData.filter(t => {
      if (filter === 'past') return t.endDate < today;
      if (filter === 'future') return t.startDate > today;
      if (filter === 'ongoing') return t.startDate <= today && t.endDate >= today;
      return true;
    });

    const viewTournament = (t)=>{
      console.log(t);
      navigate('/tournamentDetails/'+t, { replace: true });
    }
  
    return (
      <div className="container py-3 py-md-5">
        {/* Header Section: Stack on mobile, side-by-side on desktop */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 mb-md-5">
          <div className="mb-3 mb-md-0">
            <h1 className="fw-bold text-dark mb-1">Tournaments</h1>
            <p className="text-muted small">Live sports event management</p>
          </div>
          
          {/* Responsive Pill Tabs */}
          <div className="nav nav-pills nav-pills-custom bg-white shadow-sm p-1 rounded-pill">
            {['past', 'ongoing', 'future'].map((type) => (
              <button
                key={type}
                className={`nav-link  ${filter === type ? 'active' : ''}`}
                onClick={() => setFilter(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>
  
        {/* Grid: 1 column on mobile, 2 on tablet, 3 on desktop */}
        <div className="row">
          {filteredTournaments.length > 0 ? (
            filteredTournaments.map((t, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div className="card tournament-card shadow-sm">
                  <div className="card-body">
                    {/* Status & Type */}
                    <div className="d-flex justify-content-between mb-2">
                      <span className="badge bg-light text-dark fw-normal">{t.type}</span>
                      <div className="d-flex align-items-center">
                        {filter === 'ongoing' && <span className="status-indicator bg-success"></span>}
                        <span className={`small fw-bold ${filter === 'ongoing' ? 'text-success' : 'text-muted'}`}>
                          {filter.toUpperCase()}
                        </span>
                      </div>
                    </div>
  
                    <h4 className="fw-bold mb-3">{t.tournamentName}</h4>
                    
                    {/* Venue Info */}
                    <div className="mb-3">
                      <div className="d-flex align-items-center text-muted small">
                        <i className="bi bi-geo-alt-fill text-success"></i>
                        <span className="text-dark fw-medium">{t.venue}</span>
                      </div>
                    </div>
  
                    {/* Dates: Flexbox for better alignment */}
                    <div className="d-flex">
                      <div className="date-badge flex-fill text-center">
                        <div className="text-muted x-small">START</div>
                        <div className="fw-bold small">{t.startDate}</div>
                      </div>
                      <div className="date-badge flex-fill text-center">
                        <div className="text-muted x-small">END</div>
                        <div className="fw-bold small">{t.endDate}</div>
                      </div>
                    </div>
  
                    {/* Footer Stats */}
                    <div className="d-flex justify-content-between align-items-center pt-3 border-top mt-auto">
                      <div className="text-muted small">
                        <i className="bi bi-people-fill me-1"></i> {t.noOfTeams} Teams
                      </div>
                      <button className="btn btn-success btn-sm rounded-pill px-4 shadow-sm" onClick={()=>{viewTournament(t.tournamentId)}}>
                        View
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <h5 className="text-muted">No {filter} tournaments found.</h5>
            </div>
          )}
        </div>
      </div>
    );
};

// Helper for Styling
const getStatusBadge = (status) => {
    if (status === 'ongoing') return 'bg-success';
    if (status === 'future') return 'bg-primary';
    return 'bg-secondary';
};

export default TournamentList;