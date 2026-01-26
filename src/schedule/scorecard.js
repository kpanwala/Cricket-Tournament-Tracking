import React, { useState, useMemo, useEffect } from 'react';
import './scorecard.css';

const Scorecard = ({ players, timeline, team1Name, team2Name }) => {
  const [activeInnings, setActiveInnings] = useState(0);

  // Auto-switch to 2nd innings tab when it starts
  useEffect(() => {
    if (timeline.secondInnings?.length > 0) setActiveInnings(1);
  }, [timeline.secondInnings?.length]);

  const getPlayer = (id) => players.find((p) => p.id === id) || { name: 'Unknown' };

  const formatOvers = (totalBalls) => {
    const overs = Math.floor(totalBalls / 6);
    const balls = totalBalls % 6;
    return balls === 0 ? `${overs}` : `${overs}.${balls}`;
  };

  const processedData = useMemo(() => {
    const process = (inningsData = []) => {
      const batters = {};
      const bowlers = {};
      const fallOfWickets = [];
      let totalRuns = 0;
      let extras = { wide: 0, 'no-ball': 0, lb: 0, total: 0 };
      let legalBalls = 0;
      let strikerId = null;

      inningsData.forEach((ball, index) => {
        if (index === inningsData.length - 1) strikerId = ball.batterId1;
        if (ball.isExtra) {
          extras.total += ball.runs;
          if (ball.extraType) extras[ball.extraType] = (extras[ball.extraType] || 0) + ball.runs;
        }
        totalRuns += ball.runs;
        if (ball.extraType !== 'wide' && ball.extraType !== 'no-ball') legalBalls++;

        // Batting
        if (!batters[ball.batterId1]) batters[ball.batterId1] = { r: 0, b: 0, f: 0, s: 0, out: 'not out' };
        const b = batters[ball.batterId1];
        if (ball.extraType !== 'wide') {
          b.b++;
          if (!ball.isExtra || ball.extraType === 'no-ball') {
            b.r += ball.runs;
            if (ball.runs === 4) b.f++;
            if (ball.runs === 6) b.s++;
          }
        }
        if (ball.isWicket) {
          const bName = getPlayer(ball.bowlerId).name;
          b.out = ball.wicketType === 'bowled' ? `b ${bName}` : `${ball.wicketType} b ${bName}`;
          fallOfWickets.push({ score: totalRuns, wicketNum: fallOfWickets.length + 1, player: getPlayer(ball.batterId1).name, over: formatOvers(legalBalls) });
        }

        // Bowling
        if (!bowlers[ball.bowlerId]) bowlers[ball.bowlerId] = { balls: 0, m: 0, r: 0, w: 0 };
        const bl = bowlers[ball.bowlerId];
        if (ball.extraType !== 'wide' && ball.extraType !== 'no-ball') bl.balls++;
        if (ball.extraType !== 'lb') bl.r += ball.runs;
        if (ball.isWicket && ball.wicketType !== 'run-out') bl.w++;
      });

      return { batters, bowlers, extras, totalRuns, fallOfWickets, overs: formatOvers(legalBalls), strikerId };
    };

    return [process(timeline.firstInnings), process(timeline.secondInnings)];
  }, [timeline, players]);

  const current = processedData[activeInnings];

  return (
    <div className="scorecard-container shadow rounded-4 overflow-hidden">
      <div className="scorecard-tabs d-flex">
        <div className={`scorecard-tab flex-fill ${activeInnings === 0 ? 'active' : ''}`} onClick={() => setActiveInnings(0)}>{team1Name}</div>
        <div className={`scorecard-tab flex-fill ${activeInnings === 1 ? 'active' : ''}`} onClick={() => setActiveInnings(1)}>{team2Name}</div>
      </div>

      <table className="scorecard-table">
        <thead>
          <tr className="header-row">
            <th className="scorecard-th text-start ps-3">Batting</th>
            <th className="scorecard-th">R</th><th className="scorecard-th">B</th>
            <th className="scorecard-th">4s</th><th className="scorecard-th">6s</th>
            <th className="scorecard-th text-end pe-3">S/R</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(current.batters).map(([id, s]) => (
            <tr key={id} className={s.out === 'not out' ? 'on-strike scorecard-row' : "scorecard-row"}>
              <td className="player-cell">
                <div className="avatar-bat">{getPlayer(id).name.charAt(0)}</div>
                <div>
                  <div className="player-name">
                    {getPlayer(id).name} {id === current.strikerId && s.out === 'not out' && <span className="strike-mark">*</span>}
                  </div>
                  <div className="dismissal-text">{s.out}</div>
                </div>
              </td>
              <td className="stat-cell-bold">{s.r}</td>
              <td className="stat-cell">{s.b}</td>
              <td className="stat-cell">{s.f}</td>
              <td className="stat-cell">{s.s}</td>
              <td className="stat-cell text-end pe-3">{s.b > 0 ? ((s.r/s.b)*100).toFixed(2) : '0.00'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="summary-row px-3">
        <div className="summary-label">Total</div>
        <div className="summary-value"><strong>{current.totalRuns}</strong> ({current.fallOfWickets.length} wickets, {current.overs} overs)</div>
      </div>

      <table className="scorecard-table mt-4">
        <thead>
          <tr className="header-row">
            <th className="scorecard-th text-start ps-3">Bowling</th>
            <th className="scorecard-th">O</th><th className="scorecard-th">R</th>
            <th className="scorecard-th">W</th><th className="scorecard-th text-end pe-3">Econ</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(current.bowlers).map(([id, s]) => (
            <tr key={id} className="scorecard-row">
              <td className="player-cell ps-3">
                <div className="avatar-bowl">👤</div>
                <div className="player-name">{getPlayer(id).name}</div>
              </td>
              <td className="stat-cell">{formatOvers(s.balls)}</td>
              <td className="stat-cell-bold">{s.r}</td>
              <td className="stat-cell-bold">{s.w}</td>
              <td className="stat-cell text-end pe-3">{s.balls > 0 ? ((s.r/s.balls)*6).toFixed(2) : '0.00'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Scorecard;