import { useNavigate, useParams } from "react-router-dom";
import './tournamentDetails.css';
import { useEffect, useState } from "react";

const TournamentDetails = ({ formData }) => {
    let { id } = useParams();
    let [tournamentData, setTournamentData] = useState(null);
    let navigate = useNavigate();

    useEffect(() => {
        if (!formData || formData.length === 0) return;

        // 1. Find the specific tournament
        const foundTournament = formData.find(t => t.tournamentId == id);

        if (foundTournament) {
            // 2. Create a DEEP COPY so we don't break the original data
            const tournamentCopy = JSON.parse(JSON.stringify(foundTournament));
            const today = new Date().toISOString().split('T')[0];
            if (foundTournament.endDate < today) {
                tournamentCopy.matches.sort((a, b) => new Date(b.date) - new Date(a.date));
            }
            else{
                tournamentCopy.matches.sort((a, b) => new Date(a.date) - new Date(b.date));
            }

            // 3. Format the tournament's main date
            if (tournamentCopy.date) {
                const dateObj = new Date(tournamentCopy.date + 'T00:00:00');
                tournamentCopy.date = new Intl.DateTimeFormat('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                }).format(dateObj);
            }

            // 4. If matches have dates, format those too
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
    }, [id, formData]); // Add dependencies

    const getTeamName = (id) => {
        const team = tournamentData.teams.find(t => t.teamId === parseInt(id));
        return team ? team.teamName : "Unknown";
    };

    const getMatchTimeline = (matchId) => {
        navigate('matchTimeline/'+matchId, { replace: true });
    }

    return (tournamentData != null ? (
        <div className="container py-4">
            <div className="d-flex align-items-center mb-4">
                <button className="btn btn-link text-success p-0 me-3">
                    <i className="bi bi-arrow-left fs-4"></i>
                </button>
                <h2 className="fw-bold mb-0">{tournamentData.tournamentName} - Matches</h2>
            </div>

            <div className="row">
                {tournamentData.matches?.map((match) => (
                    <div key={match.id} className="col-12">
                        <div className="card match-card  shadow-sm overflow-hidden" onClick={()=>getMatchTimeline( match.id)}>
                            <div className="card-header bg-light d-flex justify-content-between  py-2">
                                <span className="fw-bold">{match.type.toUpperCase()}</span>
                                <span className="small text-muted">{match.date}</span>
                            </div>

                            <div className="card-body">
                                {/* Parent container: Flex row, center items vertically */}
                                <div className="d-flex align-items-center text-center">

                                    {/* Team 1: flex-1 makes it take half the available space */}
                                    <div className="flex-grow-1">
                                        <h5 className="fw-bold mb-1">{getTeamName(match.team1Id)}</h5>
                                        <div className="fs-5 fw-bold text-dark">
                                            {match.team1RunsScored}/{match.team1wickets}
                                        </div>
                                    </div>

                                    {/* VS Divider: fixed width or shrink-to-fit */}
                                    <div className="px-3">
                                        <div className="vs-circle">VS</div>
                                    </div>

                                    {/* Team 2: flex-1 makes it take the other half */}
                                    <div className="flex-grow-1">
                                        <h5 className="fw-bold mb-1">{getTeamName(match.team2Id)}</h5>
                                        <div className="fs-5 fw-bold text-dark">
                                            {match.team2RunsScored}/{match.team2wickets}
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {match.wonByTeamId && (
                                <div className="card-footer text-center">
                                    <p className="text-success small mb-0 fw-bold">
                                        🎉 {getTeamName(match.wonByTeamId)} won the match
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    ) : <h2>There was a error in fetching data</h2>);
}

export default TournamentDetails;