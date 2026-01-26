import React, { useMemo } from 'react';
import './matchTimeline.css';

const MatchTimeline = ({ timeline = [] }) => {
    const groupedData = useMemo(() => {
        let runningRuns = 0;
        let runningWickets = 0;
        const overStats = {};

        const grouped = timeline.reduce((acc, curr) => {
            if (!acc[curr.over]) acc[curr.over] = [];
            acc[curr.over].push(curr);
            return acc;
        }, {});

        Object.keys(grouped).forEach((overNum) => {
            const balls = grouped[overNum];
            const overRuns = balls.reduce((sum, ball) => {
                const extraPenalty = (ball.extraType === 'wide' || ball.extraType === 'no-ball') ? 1 : 0;
                return sum + (ball.runs || 0) + extraPenalty;
            }, 0);
            const overWickets = balls.filter(b => b.isWicket).length;

            runningRuns += overRuns;
            runningWickets += overWickets;
            overStats[overNum] = {
                runsInOver: overRuns,
                wicketsInOver: overWickets,
                cumulativeScore: `${runningRuns}/${runningWickets}`
            };
        });

        return { grouped, overStats };
    }, [timeline]);

    const getBallColor = (ball) => {
        if (ball.isWicket) return 'bg-danger text-white'; 
        if (ball.runs === 4 || ball.runs === 6) return 'bg-dark text-white'; 
        if (['wide', 'no-ball'].includes(ball.extraType)) return 'bg-warning text-dark';
        return 'bg-light text-dark border'; 
    };

    return (
        <div className="timeline-container p-3 bg-white rounded-4 shadow-sm border">
            <h5 className="fw-bold mb-4 border-bottom pb-2">Recent Timeline</h5>
            
            {Object.keys(groupedData.grouped).length > 0 ? (
                Object.keys(groupedData.grouped).reverse().map((overNum) => (
                    <div key={overNum} className="over-row d-flex align-items-center mb-3 p-2 border rounded shadow-sm">
                        <div className="over-label me-3 text-center" style={{ minWidth: '50px' }}>
                            <span className="small text-muted d-block text-uppercase">Over</span>
                            <span className="fw-bold fs-5">{overNum}</span>
                        </div>

                        <div className="balls-list d-flex flex-wrap gap-2 flex-grow-1">
                            {groupedData.grouped[overNum].map((ball, idx) => (
                                <div key={idx} className="text-center">
                                    <div className={`ball-circle ${getBallColor(ball)}`}>
                                        {ball.isWicket ? 'W' : 
                                         ball.extraType === 'wide' ? 'Wd' : 
                                         ball.extraType === 'no-ball' ? 'Nb' : ball.runs}
                                    </div>
                                    <span className="x-small text-muted d-block mt-1">
                                        {['wide', 'no-ball'].includes(ball.extraType) ? '-' : `${overNum}.${ball.ball}`}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="over-total ms-3 ps-3 border-start text-end" style={{ minWidth: '90px' }}>
                            <div className="fw-bold">{groupedData.overStats[overNum].runsInOver} Runs</div>
                            <div className="text-primary small fw-bold">
                                {groupedData.overStats[overNum].cumulativeScore}
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className="p-4 text-center text-muted">Waiting for match to start...</div>
            )}
        </div>
    );
};

export default MatchTimeline;