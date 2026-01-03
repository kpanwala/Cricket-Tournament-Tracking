import React from 'react';
import { useParams } from 'react-router-dom';
import './matchTimeline.css';

const MatchTimeline = ({ formData }) => {
    let { tournamentId, matchId } = useParams();
    
    // 1. Find the match data
    const tournament = formData.find(e => e.tournamentId == tournamentId);
    const match = tournament?.matches?.find(m => m.id == matchId);

    if (!match || !match.timeline) {
        return <div className="p-3">Match not found.</div>;
    }

    // 2. Group timeline into overs
    const groupedOvers = match.timeline.reduce((acc, curr) => {
        if (!acc[curr.over]) acc[curr.over] = [];
        acc[curr.over].push(curr);
        return acc;
    }, {});

    // 3. Pre-calculate Totals per over (Chronologically)
    // We do this because we need the cumulative score even if we display overs in reverse.
    let runningRuns = 0;
    let runningWickets = 0;
    const overStats = {};

    Object.keys(groupedOvers).forEach((overNum) => {
        const balls = groupedOvers[overNum];
        
        // Calculate runs for this specific over
        const overRuns = balls.reduce((sum, ball) => {
            const extraPenalty = (ball.extraType === 'wide' || ball.extraType === 'no-ball') ? 1 : 0;
            return sum + (ball.runs || 0) + extraPenalty;
        }, 0);

        const overWickets = balls.filter(b => b.isWicket).length;

        runningRuns += overRuns;
        runningWickets += overWickets;

        // Store the totals as they stood at the end of THIS over
        overStats[overNum] = {
            runsInOver: overRuns,
            wicketsInOver: overWickets,
            cumulativeScore: `${runningRuns}/${runningWickets}`
        };
    });

    const getBallColor = (ball) => {
        if (ball.isWicket) return 'bg-danger text-white'; 
        if (ball.runs === 4 || ball.runs === 6) return 'bg-dark text-white'; 
        if (['wide', 'no-ball', 'byes'].includes(ball.extraType)) return 'bg-warning text-dark';
        return 'bg-light text-dark border'; 
    };

    return (
        <div className="timeline-container p-3 bg-white rounded-4 shadow-sm">
            <h5 className="fw-bold mb-4 border-bottom pb-2">Match Timeline</h5>
            
            {/* Displaying overs in Reverse (Latest first) */}
            {Object.keys(groupedOvers).reverse().map((overNum) => (
                <div key={overNum} className="over-row d-flex align-items-center mb-4 p-2 border rounded">
                    {/* Over Label */}
                    <div className="over-label me-3 text-center" style={{ minWidth: '60px' }}>
                        <span className="small text-muted d-block uppercase">Over</span>
                        <span className="fw-bold fs-5">{overNum}</span>
                    </div>

                    {/* Balls in the Over */}
                    <div className="balls-list d-flex flex-wrap gap-2 flex-grow-1">
                        {groupedOvers[overNum].map((ball, idx) => (
                            <div key={idx} className="text-center">
                                <div className={`ball-circle ${getBallColor(ball)}`}>
                                    {ball.isWicket 
                                        ? (ball.runs > 0 ? `W+${ball.runs}` : 'W') 
                                        : (ball.extraType === 'wide' 
                                            ? (ball.runs > 0 ? `Wd+${ball.runs}` : 'Wd') 
                                            : (ball.extraType === 'no-ball' 
                                                ? (ball.runs > 0 ? `Nb+${ball.runs}` : 'Nb') 
                                                : (ball.extraType === 'byes' 
                                                    ? (ball.runs > 0 ? `B+${ball.runs}` : 'B') : ball.runs)
                                                ))
                                    }
                                </div>
                                <span className="x-small text-muted d-block mt-1">
                                    {['wide', 'no-ball'].includes(ball.extraType)
                                        ? '-' : `${overNum}.${ball.ball}`}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Over Summary Section */}
                    <div className="over-total ms-3 ps-3 border-start text-end" style={{ minWidth: '100px' }}>
                        <div className="mb-1">
                            <span className="fw-bold">{overStats[overNum].runsInOver+" "}</span>
                            <span className="small text-muted me-1">Runs</span>
                        </div>
                        <div className="text-primary fw-bold" style={{ fontSize: '0.9rem' }}>
                            {overStats[overNum].cumulativeScore}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MatchTimeline;