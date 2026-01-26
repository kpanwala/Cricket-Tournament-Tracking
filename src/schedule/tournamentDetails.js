import { useNavigate, useParams } from "react-router-dom";
import './tournamentDetails.css';
import { useEffect, useState } from "react";

const TournamentDetails = ({ formData }) => {
    let { id } = useParams();
    let [tournamentData, setTournamentData] = useState(null);
    let navigate = useNavigate();

    useEffect(() => {
        if(typeof id=='string') id = parseInt(id);

        if (!formData || formData.length === 0) return;

        // 1. Find the specific tournament
        const foundTournament = formData.find(t => t.tournamentId == parseInt(id));

        if (foundTournament) {
            // 2. Create a DEEP COPY so we don't break the original data
            const tournamentCopy = JSON.parse(JSON.stringify(foundTournament));
            const today = new Date().toISOString().split('T')[0];

            // 3. Sorting Logic: Past tournaments show latest first, Future show earliest first
            if (foundTournament.endDate < today) {
                tournamentCopy.matches.sort((a, b) => new Date(b.date) - new Date(a.date));
            } else {
                tournamentCopy.matches.sort((a, b) => new Date(a.date) - new Date(b.date));
            }

            // 4. Format the tournament's main date
            if (tournamentCopy.date) {
                const dateObj = new Date(tournamentCopy.date + 'T00:00:00');
                tournamentCopy.date = new Intl.DateTimeFormat('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                }).format(dateObj);
            }

            // 5. Format match dates to "DD MMM YYYY"
            tournamentCopy.matches = tournamentCopy.matches?.map(match => {
                const matchDate = new Date(match.date + 'T00:00:00');
                return {
                    ...match,
                    date: isNaN(matchDate) ? match.date : new Intl.DateTimeFormat('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                    }).format(matchDate)
                };
            });

            setTournamentData(tournamentCopy);
        }
    }, [id, formData]);

    const getTeamName = (id) => {
        if (!tournamentData) return "Loading...";
        const team = tournamentData.teams.find(t => t.teamId === parseInt(id));
        return team ? team.teamName : "Unknown";
    };

    const handleMatchClick = (match) => {
        // Only navigate to timeline if the match has started or finished
        if (match.status !== 'scheduled') {
            navigate(`matchTimeline/${match.id}`, { replace: true });
        }
    };

    if (!tournamentData) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-4">
            {/* Header Section */}
            <div className="d-flex align-items-center mb-4">
                <button className="btn btn-link text-success p-0 me-3" onClick={() => navigate(-1)}>
                    <i className="bi bi-arrow-left fs-4"></i>
                </button>
                <div>
                    <h2 className="fw-bold mb-0">{tournamentData.tournamentName}</h2>
                    <span className="text-muted small">{tournamentData.venue}</span>
                </div>
            </div>

            <div className="row g-3">
                {tournamentData.matches?.map((match) => {
                    const isScheduled = match.status === 'scheduled';
                    
                    return (
                        <div key={match.id} className="col-12">
                            <div 
                                className={`card match-card shadow-sm border-0 ${isScheduled ? 'scheduled-mode' : 'completed-mode'}`} 
                                onClick={() => handleMatchClick(match)}
                                style={{ cursor: isScheduled ? 'default' : 'pointer' }}
                            >
                                {/* Card Header: Match Type & Date */}
                                <div className="card-header bg-white d-flex justify-content-between align-items-center py-2 border-0">
                                    <span className={`badge rounded-pill ${isScheduled ? 'bg-light text-dark' : 'bg-success-soft text-success'}`}>
                                        {match.type.toUpperCase()}
                                    </span>
                                    <span className="small fw-bold text-muted">{match.date}</span>
                                </div>

                                <div className="card-body py-3">
                                    <div className="d-flex align-items-center justify-content-between">
                                        
                                        {/* Team 1 Area */}
                                        <div className="text-center flex-grow-1">
                                            <h5 className="fw-bold mb-1">{getTeamName(match.team1Id)}</h5>
                                            {!isScheduled && (
                                                <div className="fs-5 fw-bold text-dark">
                                                    {match.team1RunsScored}/{match.team1wickets}
                                                </div>
                                            )}
                                        </div>

                                        {/* Center "VS" or "Time" Area */}
                                        <div className="px-4 text-center">
                                            {isScheduled ? (
                                                <div className="d-flex flex-column align-items-center">
                                                    <span className="text-muted x-small fw-bold">TIME</span>
                                                    <span className="fw-bold text-dark">{match.time}</span>
                                                    <div className="vs-divider-line"></div>
                                                </div>
                                            ) : (
                                                <div className="vs-badge">VS</div>
                                            )}
                                        </div>

                                        {/* Team 2 Area */}
                                        <div className="text-center flex-grow-1">
                                            <h5 className="fw-bold mb-1">{getTeamName(match.team2Id)}</h5>
                                            {!isScheduled && (
                                                <div className="fs-5 fw-bold text-dark">
                                                    {match.team2RunsScored}/{match.team2wickets}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Footer: Winner Info or Venue */}
                                <div className="card-footer bg-white border-0 py-2 text-center border-top-dashed">
                                    {isScheduled ? (
                                        <span className="small text-muted">
                                            <i className="bi bi-geo-alt-fill text-success me-1"></i>
                                            Venue: <strong>{match.venue}</strong>
                                        </span>
                                    ) : (
                                        match.wonByTeamId && (
                                            <p className="text-success small mb-0 fw-bold">
                                                🎉 {getTeamName(match.wonByTeamId)} won the match
                                            </p>
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default TournamentDetails;