import React from 'react';
import './matchScoreSummary.css';

const MatchScoreSummary = ({ match, team1Name, team2Name }) => {
    const { status, timeline, totalOvers } = match;

    const getInningsStats = (inningsTimeline = []) => {
        let runs = 0;
        let wickets = 0;
        let legalBalls = 0;

        inningsTimeline.forEach(ball => {
            runs += ball.runs;
            if (ball.isWicket) wickets++;
            if (ball.extraType !== 'wide' && ball.extraType !== 'no-ball') {
                legalBalls++;
            }
        });

        const ov = Math.floor(legalBalls / 6);
        const bl = legalBalls % 6;

        return { 
            score: runs, 
            wickets, 
            overs: `${ov}.${bl}`, 
            totalBalls: legalBalls,
            crr: legalBalls > 0 ? ((runs / legalBalls) * 6).toFixed(2) : "0.00"
        };
    };

    const firstInnings = getInningsStats(timeline?.firstInnings);
    const secondInnings = getInningsStats(timeline?.secondInnings);

    // Chasing Calculations
    const target = firstInnings.score + 1;
    const runsNeeded = target - secondInnings.score;
    const totalPossibleBalls = totalOvers * 6;
    const remainingBalls = totalPossibleBalls - secondInnings.totalBalls;
    const rrr = remainingBalls > 0 ? ((runsNeeded / remainingBalls) * 6).toFixed(2) : "0.00";

    // Game Over Logic
    const isChasingTeamWon = secondInnings.score >= target;
    const isBattingTeamWon = (remainingBalls <= 0 || secondInnings.wickets >= 10) && secondInnings.score < firstInnings.score;
    const isTie = (remainingBalls <= 0 || secondInnings.wickets >= 10) && secondInnings.score === firstInnings.score;
    const isGameOver = isChasingTeamWon || isBattingTeamWon || isTie;

    return (
        <div className="scorecard-card p-3 rounded-4 bg-white shadow-sm border">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="badge bg-light text-dark border px-3 py-2">{match.type?.toUpperCase()}</span>
                <div className="d-flex align-items-center">
                    {!isGameOver && status === 'in progress' && <span className="live-dot text-success me-2">●</span>}
                    <span className={`badge ${isGameOver ? 'bg-secondary' : 'bg-success'} px-3 py-2`}>
                        {isGameOver ? 'COMPLETED' : 'LIVE'}
                    </span>
                </div>
            </div>

            <div className="d-flex text-center align-items-center justify-content-between">
                <div style={{ flex: '5' }}>
                    <h6 className="text-muted small mb-1">{team1Name}</h6>
                    <h2 className="fw-bold mb-0">{firstInnings.score}/{firstInnings.wickets}</h2>
                    <div className="text-muted x-small">({firstInnings.overs}/{totalOvers} ov)</div>
                </div>

                <div className="text-muted fw-light fs-2" style={{ flex: '1' }}>|</div>

                <div style={{ flex: '5' }}>
                    <h6 className="text-muted small mb-1">{team2Name}</h6>
                    <h2 className="fw-bold mb-0">
                        {secondInnings.totalBalls === 0 && !isGameOver ? 'Yet to Bat' : `${secondInnings.score}/${secondInnings.wickets}`}
                    </h2>
                    {secondInnings.totalBalls > 0 && (
                        <div className="text-muted x-small">({secondInnings.overs}/{totalOvers} ov)</div>
                    )}
                </div>
            </div>

            <div className="mt-3 pt-2 border-top text-center">
                {!isGameOver ? (
                    <div>
                        <p className="fw-bold text-success mb-1">
                            {secondInnings.totalBalls === 0 
                                ? `${team1Name} set a target of ${target}` 
                                : `${team2Name} needs ${runsNeeded} runs in ${remainingBalls} balls`}
                        </p>
                        <span className="text-muted x-small">CRR: {secondInnings.crr} {secondInnings.totalBalls > 0 && `• RRR: ${rrr}`}</span>
                    </div>
                ) : (
                    <div className="py-1">
                        <p className="fw-bold text-success mb-0 fs-5">
                            {isTie ? "Match Tied" : `🎉 ${isChasingTeamWon ? team2Name : team1Name} won the match`}
                        </p>
                        {!isTie && (
                            <span className="text-muted small">
                                {isChasingTeamWon ? `by ${10 - secondInnings.wickets} wickets` : `by ${firstInnings.score - secondInnings.score} runs`}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MatchScoreSummary;