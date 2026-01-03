import React from 'react';

const AddMatchSchedule = ({ data, update, mainForm, updateMainForm =()=>{} }) => {
    const matches = data.matches || [];
    const typeOfMatchList = ['League', 'Quarter Final', 'Semi Final', 'Final'];
    const rounds = [...new Set(matches.map(m => m.round))].sort((a, b) => a - b);


    // Add these helper functions at the top of your file
const formatForDateInput = (dateString) => {
    if (!dateString) return "";
    // If the string is already yyyy-mm-dd, return it. 
    // Otherwise, convert to Date and extract the date part.
    const date = new Date(dateString);
    return date.toISOString().split('T')[0]; 
};

const formatForTimeInput = (timeString) => {
    if (!timeString) return "";
    // If your time is stored as "18:55", it will work. 
    // If it's a full Date object, extract the hours and minutes.
    if (timeString.includes(':')) return timeString.substring(0, 5);
    
    const date = new Date(timeString);
    return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
};

    const handleMatchChange = (matchId, field, value) => {
        const updatedMatches = matches.map(m => {
            if (m.id === matchId) {
                return { ...m, [field]: value };
            }
            return m;
        });
        update({ matches: updatedMatches });
    };

    const addMatch = () => {
        const newMatch = {
            id: Date.now(), // Unique ID using timestamp
            round: 1,
            team1Id: "",
            team2Id: "",
            venue: data.venue,
            type: "League",
            date: "",
            time: "",
            status: "scheduled",
            totalOvers: data.defaultOvers, // Defaulting to 20 or parent state
            timeline: []
        };
        update({ matches: [...matches, newMatch] });
    };

    return (
        <div className="form-step">
            <div className="d-flex justify-content-between align-items-center">
                <h3>Step 4: Match Schedule</h3>
            </div>
            {rounds.length === 0 ? (
                <div className="text-center p-5 mb-4 border rounded-3 bg-light">
                    <p className="mb-0 text-muted">No matches scheduled. Click "+ Add Match" to begin.</p>
                </div>
            ) : (
                rounds.map(round => (
                    <div key={round}>

                        <div className="row">
                            {matches.filter(m => m.round === round).map((match, mIdx) => (
                                <div key={match.id} className="card" style={{ borderLeft: '5px solid rgba(104, 170, 106, 0.85)' }}>
                                    <div className="card-header" style={{ backgroundColor: 'rgba(104, 170, 106, 0.1)' }}>
                                        <h5 className="mb-0 text-success">
                                            {match.type!="Final" ? match.type +" Match: "+ (mIdx + 1) : match.type +" 🏆"}
                                        </h5>
                                    </div>
                                    <div className="card-body mb-0">
                                        <div className="row align-items-center">
                                            {/* Team 1 Select */}
                                            <div className="col-md-4">
                                                <label className="small text-muted">Team A</label>
                                                <select
                                                    className="form-select"
                                                    value={match.team1Id}
                                                    onChange={(e) => handleMatchChange(match.id, 'team1Id', e.target.value)}
                                                >
                                                    <option value="">Select Team</option>
                                                    {data.teams.map(t => (
                                                        <option key={t.teamId} value={t.teamId} disabled={t.teamId == match.team2Id}>
                                                            {t.teamName}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="col-md-1 text-center mt-4 fw-bold text-success">VS</div>

                                            {/* Team 2 Select */}
                                            <div className="col-md-4">
                                                <label className="small text-muted">Team B</label>
                                                <select
                                                    className="form-select"
                                                    value={match.team2Id}
                                                    onChange={(e) => handleMatchChange(match.id, 'team2Id', e.target.value)}
                                                >
                                                    <option value="">Select Team</option>
                                                    {data.teams.map(t => (
                                                        <option key={t.teamId} value={t.teamId} disabled={t.teamId == match.team1Id}>
                                                            {t.teamName}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="col-md-4">
                                                <label className="small text-muted">Date</label>
                                                <input type="date" className="form-control form-control-md"
                                                    value={formatForDateInput(match.date)}
                                                    onChange={(e) => handleMatchChange(match.id, 'date', e.target.value)} />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="small text-muted">Time</label>
                                                <input type="time" className="form-control form-control-md"
                                                    value={formatForTimeInput(match.time)}
                                                    onChange={(e) => handleMatchChange(match.id, 'time', e.target.value)} />
                                            </div>

                                            {/* Overs Input */}
                                            <div className="col-md-3">
                                                <label className="small text-muted">Total Overs</label>
                                                <input
                                                    type="number"
                                                    className="form-control form-control-md"
                                                    value={match.totalOvers}
                                                    onChange={(e) => handleMatchChange(match.id, 'totalOvers', e.target.value)}
                                                    min="1"
                                                />
                                            </div>

                                            <div className="col-md-4">
                                                <label className="small text-muted">Venue</label>
                                                <input
                                                    className="form-control form-control-md"
                                                    value={match.venue}
                                                    placeholder="Venue"
                                                    onChange={(e) => handleMatchChange(match.id, 'venue', e.target.value)}
                                                />
                                            </div>

                                            <div className="col-md-4">
                                                <label className="small text-muted">Type of Match</label>
                                                <select
                                                    className="form-select"
                                                    value={match.type}
                                                    onChange={(e) => handleMatchChange(match.id, 'type', e.target.value)}
                                                >
                                                    <option value="">Select type</option>
                                                    {typeOfMatchList.map(t => (
                                                        <option key={t} value={match.type || "League"}>
                                                            {t}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}
            {/* Change justify-content-between to justify-content-center */}
            <div className="d-flex justify-content-center align-items-center">
                <button
                    className="btn-primary"
                    style={{
                        borderRadius: '20px',
                        minWidth: '10rem'     // Ensures it looks prominent in the center
                    }}
                    onClick={addMatch}
                >
                    + Add Match
                </button>
            </div>
        </div>
    );
};

export default AddMatchSchedule;