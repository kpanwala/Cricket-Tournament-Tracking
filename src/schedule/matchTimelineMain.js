import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import MatchTimeline from './matchTimeline';
import MatchScoreSummary from './matchScoreSummary';
import Scorecard from './scorecard';

const MatchTimelineMain = ({ formData }) => {
    let { tournamentId, matchId } = useParams();
    
    const [tournament, setTournament] = useState(formData.find(e => e.tournamentId == tournamentId));
    const [match, setMatch] = useState(tournament?.matches?.find(m => m.id == matchId));
    const [timeline, setTimeline] = useState(match.timeline);
    const [activeTab, setActiveTab] = useState(0);
    const [team1Name, setTeam1Name] = useState('team 1');
    const [team2Name, setTeam2Name] = useState('team 2');
    //const [activeTab, setActiveTab] = useState(0);

    useEffect(()=>{
        console.log(match, tournament);
        // setTimeout(()=>{
        //     let newTimeline= {
        //         firstInnings: timeline.firstInnings,
        //         secondInnings: [...timeline.secondInnings, { "over": 3, "ball": 6, "batterId1": "105", "batterId2": "104", "bowlerId": "1767073350380", "runs": 3, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Pushed to long-off for two" }]
        //     }
        //     match.timeline = newTimeline;
        //     setTimeline(newTimeline);
        //     setMatch(match);
        //     console.log(newTimeline);
        // },5000)
    }, []);

    useEffect(()=>{
        let t1 = tournament.teams.find((e)=>parseInt(e.teamId)==parseInt(match.team1Id));
        setTeam1Name(t1.teamName);
        let t2 = tournament.teams.find((e)=>parseInt(e.teamId)==parseInt(match.team2Id));
        setTeam2Name(t2.teamName);
    }, [match]);

    return <>
    <MatchScoreSummary match={match} team1Name={team1Name} team2Name={team2Name}/>
    <Scorecard players={tournament.players} timeline={timeline} team1Name={team1Name} team2Name={team2Name}/>
        {
        timeline=={} ? 
        (<div className="p-3">Match not started yet</div>) : 
        (
            <div className="match-tabs">
                {/* Navigation */}
                <div className="nav nav-pills bg-light p-1 rounded-pill shadow-sm justify-content-center">
                    <button
                        className={`nav-link rounded-pill ${activeTab === 0 ? 'active bg-success' : 'text-dark'}`}
                        onClick={() => setActiveTab(0)}
                    >
                        1st Innings
                    </button>
                    <button
                        className={`nav-link rounded-pill ${activeTab === 1 ? 'active bg-success' : 'text-dark'}`}
                        onClick={() => setActiveTab(1)}
                    >
                        2nd Innings
                    </button>
                </div>

                {/* Content: Passing specific innings data to your MatchScoreSummary or MatchTimeline */}
                <div className="card border-0 shadow-sm">
                    {activeTab === 0 ? (
                        <div className="p-3">
                            {/* Show only 1st innings stats/timeline */}
                            <MatchTimeline timeline={timeline.firstInnings}/>
                        </div>
                    ) : (
                        <div className="p-3">
                            {/* Show only 2nd innings stats/timeline */}
                            <MatchTimeline timeline={timeline.secondInnings}/>
                        </div>
                    )}
                </div>
            </div>
        )
    }
    </>
};
export default MatchTimelineMain;