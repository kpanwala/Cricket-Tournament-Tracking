import { useEffect } from "react";
const AddTournamentDetails = ({ data, update}) => {

    useEffect(()=>{
        console.log(data);
    },data)
    
    const handleChange = (e) => {
        update({ [e.target.name]: e.target.value });
    };

    return (
        <div className="form-step">
            <h3>Step 1: Tournament Details</h3>
            <div className="input-group">
                <label>Tournament Name</label>
                <input name="tournamentName" value={data.tournamentName} onChange={handleChange} placeholder="e.g. Summer Bash 2024" />
            </div>

            <div className="row">
                <div className="col">
                    <label>Tournament Type</label>
                    <select name="type" value={data.type} onChange={handleChange}>
                        <option value="Knockout">Knockout</option>
                        <option value="Round Robin">Round Robin</option>
                        <option value="Double Round Robin">Double Round Robin</option>
                        <option value="Custom">Custom</option>
                    </select>
                </div>
                <div className="col">
                    <label>Venue</label>
                    <input name="venue" value={data.venue} onChange={handleChange} placeholder="Stadium or City" />
                </div>
            </div>

            <div className="row">
                <div className="col">
                    <label>Start Date</label>
                    <input type="date" name="startDate" value={data.startDate} onChange={handleChange} />
                </div>
                <div className="col">
                    <label>End Date</label>
                    <input type="date" name="endDate" value={data.endDate} onChange={handleChange} />
                </div>
            </div>

            <div className="row">
                <div className="col">
                    <label>Total teams</label>
                    <input 
                        type="number" 
                        value={data.noOfTeams} 
                        onChange={(e) => update({ noOfTeams: parseInt(e.target.value) })} 
                        placeholder="0"
                    />
                </div>
                <div className="col">
                <label>Players per team</label>
                    <input 
                        type="number" 
                        value={data.playersPerTeam} 
                        onChange={(e) => update({ playersPerTeam: parseInt(e.target.value) })} 
                        placeholder="0"
                    />
                </div>

                <div className="col">
                <label>Total overs per innings</label>
                    <input 
                        type="number" 
                        value={data.defaultOvers} 
                        onChange={(e) => update({ defaultOvers: parseInt(e.target.value) })} 
                        placeholder="0"
                    />
                </div>
            </div>
        </div>
    );
};

export default AddTournamentDetails;