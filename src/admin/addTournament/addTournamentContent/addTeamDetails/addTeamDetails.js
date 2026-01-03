import { useEffect, useState } from "react";

const AddTeamDetails = ({ data, update }) => {
    // Convert noOfTeams to a number to ensure safe comparison
    const maxTeams = parseInt(data.noOfTeams) || 0;
    const currentTeamsCount = data.teams.length;

    useEffect(()=>{console.log("formData in teams ",data);},[])

    const handleTeamChange = (index, field, value) => {
        const newTeams = [...data.teams];
        newTeams[index] = { ...newTeams[index], [field]: value };
        update({ teams: newTeams });
    };

    const addTeam = () => {
        if (currentTeamsCount < maxTeams) {
            update({ 
                teams: [...data.teams, { teamId:data.teams.length, teamName: "", captain: "", players: [] }] 
            });
        }
    };

    return (
        <div className="form-step">
            <h3>Step 2: Team Details</h3>

            {/* List of created teams */}
            {data.teams.map((team, index) => (
                <div key={index} className="card">
                    <h6>Team #{index + 1}</h6>
                    <div className="row">
                        <div className="col">
                            <input 
                                placeholder="Team Name" 
                                value={team.teamName} 
                                onChange={(e) => handleTeamChange(index, 'teamName', e.target.value)} 
                            />
                        </div>
                    </div>
                </div>
            ))}

            {/* Conditional Button Logic */}
            <div className="mt-3">
                {currentTeamsCount < maxTeams ? (
                    <button 
                        className="btn-primary" 
                        style={{ padding: '6px 15px', fontSize: '0.85rem', borderRadius: '20px' }}
                        onClick={addTeam}
                    >
                        + Add Team Details ({currentTeamsCount}/{maxTeams})
                    </button>
                ) : (
                    <div className="alert alert-success">
                        ✅ All {maxTeams} teams have been added.
                    </div>
                )}
            </div>
        </div>
    )
};

export default AddTeamDetails;