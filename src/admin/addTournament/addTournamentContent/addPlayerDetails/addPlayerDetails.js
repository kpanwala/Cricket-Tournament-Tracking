import React, { useEffect } from 'react';
import './addPlayerDetails.css';

const AddPlayerDetails = ({ data, update }) => {
    
    const handlePlayerChange = (teamIndex, playerIndex, field, value) => {
        const updatedTeams = [...data.teams];
        let allPlayers = [...data.players];
        const updatedPlayers = [...updatedTeams[teamIndex].players];
        
        updatedPlayers[playerIndex] = { 
            ...updatedPlayers[playerIndex], 
            [field]: (typeof value == 'string' ? value.trim() : value)
        };

        console.log("player changed and before ", updatedPlayers[playerIndex], allPlayers);
        allPlayers = allPlayers.map((e)=>{
            if(e.id == updatedPlayers[playerIndex].id){
                console.log("here ",e.id);
                return updatedPlayers[playerIndex];
            }
            else{
                return e;
            }
        });

        console.log("player after ", allPlayers);
        
        updatedTeams[teamIndex].players = updatedPlayers;
        
        update({ players: allPlayers});
        update({ teams: updatedTeams });
    };

    const handleCaptain = (teamIndex, playerIndex, isChecked) => {
        // 1. Clone the teams array
        const updatedTeams = [...data.teams];
        let allPlayers = [...data.players];
        
        // 2. Clone the players array for this specific team
        const updatedPlayers = updatedTeams[teamIndex].players.map((player, idx) => {
            return {
                ...player,
                // If this is the player we clicked, set to true, otherwise set to false
                // (This ensures only ONE captain per team)
                isCaptain: idx === playerIndex ? isChecked : false
            };
        });

        allPlayers = allPlayers.map((e)=>{
            updatedPlayers.forEach(p => {
                if(e.id == p.id){
                    return p;
                }
            });
            return e;
        })
    
        // 3. Update the team-level captain name (optional, but good for quick access)
        updatedTeams[teamIndex].captain = isChecked ? updatedPlayers[playerIndex].name : "";
        
        // 4. Put the updated players back into the team
        updatedTeams[teamIndex].players = updatedPlayers;
    
        // 5. Update parent state
        update({ teams: updatedTeams });
    };

    const addPlayerRow = (teamIndex) => {
        const updatedTeams = [...data.teams];
        let allPlayers = [...data.players];
        // Check if team players count is less than required players per team
        if (updatedTeams[teamIndex].players.length < data.playersPerTeam) {
            let newPlayer = { 
                id:Date.now(),
                name: "", 
                specialization: "",
                runsScored: 0,
                catches: 0,
                wickets: 0,
                isCaptain:false
            };

            updatedTeams[teamIndex].players.push(newPlayer);
            allPlayers.push(newPlayer);
            update({ players: allPlayers });
            update({ teams: updatedTeams });
        }
    };

    return (
        <div className="form-step">
            <h3>Step 3: Player Details</h3>
            <p className="text-muted">Fill in the player details for each team participating.</p>

            {data.teams.map((team, tIdx) => (
                <div key={tIdx} className="card mb-4" style={{ borderLeft: '5px solid rgb(104, 170, 106, 0.85)' }}>
                    <div className="card-header" style={{backgroundColor: 'rgba(104, 170, 106, 0.1)'}}>
                        <h5 className="mb-0 text-success">
                             Team: {team.teamName || `Team ${tIdx + 1}`}
                        </h5>
                    </div>
                    <div className="card-body">

                        {team.players.map((player, pIdx) => (
                            <div key={pIdx} className="row align-items-center rounded-2 ps-2 mx-0 player-detail-box">
                                {player.isCaptain && (
                                            <span className="badge mt-2" style={{ backgroundColor: '#F5A623', color: '#fff', width:'5rem' }}>
                                                CAPTAIN
                                            </span>
                                )}
                                <div className="row p-1">
                                    {/* Name Input */}
                                    <div className="col-lg-10 col-md-10 col-sm-10">
                                        {/* Mobile labels visible if needed */}
                                        <label className="small text-muted">Name</label>
                                        <input 
                                            className="form-control"
                                            placeholder="Enter name" 
                                            value={player.name}
                                            onChange={(e) => handlePlayerChange(tIdx, pIdx, 'name', e.target.value)}
                                        />
                                    </div>
                                    
                                    {/* Specialization Select */}
                                    <div className="col-lg-10 col-md-10 col-sm-10">
                                        <label className="small text-muted">Role</label>
                                        <select 
                                            className="form-select"
                                            value={player.specialization}
                                            onChange={(e) => handlePlayerChange(tIdx, pIdx, 'specialization', e.target.value)}
                                        >
                                            <option value="">Select Role</option>
                                            <option value="Batsman">Batsman</option>
                                            <option value="Bowler">Bowler</option>
                                            <option value="All-Rounder">All-Rounder</option>
                                            <option value="Wicket Keeper">Wicket Keeper</option>
                                        </select>
                                    </div>

                                    {/* Captain Checkbox */}
                                    <div className="d-flex flex-row mt-1">
                                        <label className="small text-muted d-block">Is Captain</label>
                                        <input 
                                            type="checkbox"
                                            className="form-check-input ms-2"
                                            style={{ 
                                                width: '20px', 
                                                height: '20px', 
                                                cursor: 'pointer',
                                                accentColor: 'rgb(104, 170, 106)' // Using your theme color
                                            }}
                                            onChange={(e) => handleCaptain(tIdx, pIdx, e.target.checked)}
                                            checked={ player.isCaptain }
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                        
                        <div className="d-flex justify-content-between align-items-center mt-3">
                            <span className="small text-muted">
                                Players added: <strong>{team.players.length}</strong> / {data.playersPerTeam}
                            </span>
                            <button 
                                className="btn-primary" 
                                style={{ padding: '6px 15px', fontSize: '0.85rem', borderRadius: '20px' }}
                                onClick={() => addPlayerRow(tIdx)}
                                disabled={team.players.length >= data.playersPerTeam }
                            >
                                + Add Player
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AddPlayerDetails;