import './App.css';
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './login/login';
import Home from './home/home';
import Admin from './admin/admin';
import AddTournamentMain from './admin/addTournament/addTournamentMain';
import User from './user/user';
import CreateAccount from './createAccount/createAccount';
import { SnackbarProvider } from './snackbar/snackbar';
import AppNavbar from './navbar/navbar';
import EditTournamentMain from './admin/editTournament/editTournamentMain';
import ProtectedRoute from './protectedRoute';
import { useState } from 'react';
import TournamentDetails from './schedule/tournamentDetails'
import TournamentList from './schedule/listTournaments';
import MatchTimeline from './schedule/matchTimeline';
// 1. Create a sub-component to handle the location-based logic
function AppContent() {
    const location = useLocation();

    // Note: Match these exactly with your Route paths (case-sensitive)
    const excludedPaths = ['/login', '/createAccount'];
    const shouldShowNavbar = !excludedPaths.includes(location.pathname);

    const [formData, setFormData] = useState([{
        tournamentId: Date.now(),
        tournamentName: "",
        type: "Round Robin",
        venue: "",
        startDate: "",
        endDate: "",
        noOfTeams: 0,
        playersPerTeam: 0,
        defaultOvers: 1,
        players: [], // Array of { name :'' , specialization: ""}
        teams: [], // Array of { teamId:0, teamName: '', captain: '', players: [] }
        matches: [] // Array of {}
    }]);

    useEffect(() => {
        // Initialize session (Better to do this inside a component or useEffect)
        if (sessionStorage.getItem('loggedIn') === null) {
            sessionStorage.setItem('loggedIn', 'false');
        }

        setFormData([
            {
                "tournamentId": Date.now(),
                "tournamentName": "SSK 7",
                "type": "Round Robin",
                "venue": "SMC",
                "startDate": "2026-01-01",
                "endDate": "2026-01-22",
                "noOfTeams": 3,
                "playersPerTeam": 2,
                "defaultOvers": 3,
                "players": [
                    {
                        "id": "1767073350378",
                        "name": "Kalp",
                        "specialization": "Batsman",
                        "runsScored": 0,
                        "catches": 0,
                        "wickets": 0,
                        "isCaptain": true
                    },
                    {
                        "id": "1767074450378",
                        "name": "Smit",
                        "specialization": "All-Rounder",
                        "runsScored": 0,
                        "catches": 0,
                        "wickets": 0,
                        "isCaptain": false
                    },
                    {
                        "id": "1767075550378",
                        "name": "Prit",
                        "specialization": "Bowler",
                        "runsScored": 0,
                        "catches": 0,
                        "wickets": 0,
                        "isCaptain": true
                    },
                    {
                        "id": "1767076650378",
                        "name": "Harsh",
                        "specialization": "Bowler",
                        "runsScored": 0,
                        "catches": 0,
                        "wickets": 0,
                        "isCaptain": false
                    },
                    {
                        "id": "176707750378",
                        "name": "Parthik",
                        "specialization": "All-Rounder",
                        "runsScored": 0,
                        "catches": 0,
                        "wickets": 0,
                        "isCaptain": true
                    },
                    {
                        "id": "1767078850378",
                        "name": "Jayesh",
                        "specialization": "Wicket Keeper",
                        "runsScored": 0,
                        "catches": 0,
                        "wickets": 0,
                        "isCaptain": false
                    }
                ],
                "teams": [
                    {
                        "teamId": 0,
                        "teamName": "Abc",
                        "captain": "Kalp",
                        "players": [
                            {
                                "id": "1767073350378",
                                "name": "Kalp",
                                "specialization": "Batsman",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": true
                            },
                            {
                                "id": "1767074450378",
                                "name": "Smit",
                                "specialization": "All-Rounder",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": false
                            }
                        ]
                    },
                    {
                        "teamId": 1,
                        "teamName": "Pqr",
                        "captain": "Prit",
                        "players": [
                            {
                                "id": "1767075550378",
                                "name": "Prit",
                                "specialization": "Bowler",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": true
                            },
                            {
                                "id": "1767076650378",
                                "name": "Harsh",
                                "specialization": "Bowler",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": false
                            }
                        ]
                    },
                    {
                        "teamId": 2,
                        "teamName": "Xyz",
                        "captain": "Parthik",
                        "players": [
                            {
                                "id": "176707750378",
                                "name": "Parthik",
                                "specialization": "All-Rounder",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": true
                            },
                            {
                                "id": "1767078850378",
                                "name": "Jayesh",
                                "specialization": "Wicket Keeper",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": false
                            }
                        ]
                    }
                ],
                "matches": [
                    {
                        "id": 1766582587683,
                        "round": 1,
                        "team1Id": "1",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "League",
                        "date": "2025-11-01",
                        "time": "18:55",
                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "team1RunsScored": 200,
                        "timeline": [
                            // --- OVER 1: Bowler ID 101 ---
                            { "over": 1, "ball": 1, "batterId": "1", "bowlerId": "101", "runs": 1, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Single to third man" },
                            { "over": 1, "ball": 2, "batterId": "2", "bowlerId": "101", "runs": 4, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Beautiful cover drive for FOUR" },
                            { "over": 1, "ball": 3, "batterId": "2", "bowlerId": "101", "runs": 0, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Dot ball, solid defense" },
                            { "over": 1, "ball": 4, "batterId": "2", "bowlerId": "101", "runs": 1, "isExtra": true, "extraType": "wide", "isWicket": false, "wicketType": null, "description": "Wide ball down leg side" },
                            { "over": 1, "ball": 4, "batterId": "2", "bowlerId": "101", "runs": 6, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Massive SIX over long on!" },
                            { "over": 1, "ball": 5, "batterId": "2", "bowlerId": "101", "runs": 1, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Dropped into the gap for one" },
                            { "over": 1, "ball": 6, "batterId": "1", "bowlerId": "101", "runs": 0, "isExtra": false, "extraType": null, "isWicket": true, "wicketType": "bowled", "description": "OUT! Clean bowled, middle stump uprooted" },

                            // --- OVER 2: Bowler ID 102 (Batter 3 comes in for Batter 1) ---
                            { "over": 2, "ball": 1, "batterId": "2", "bowlerId": "102", "runs": 2, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Hard run two" },
                            { "over": 2, "ball": 2, "batterId": "2", "bowlerId": "102", "runs": 1, "isExtra": true, "extraType": "no-ball", "isWicket": false, "wicketType": null, "description": "Front foot No-ball" },
                            { "over": 2, "ball": 2, "batterId": "2", "bowlerId": "102", "runs": 4, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Free Hit! Smashed for FOUR" },
                            { "over": 2, "ball": 3, "batterId": "2", "bowlerId": "102", "runs": 0, "isExtra": false, "extraType": null, "isWicket": true, "wicketType": "caught", "description": "OUT! Caught at deep mid-wicket" },
                            { "over": 2, "ball": 4, "batterId": "3", "bowlerId": "102", "runs": 0, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Defended back to bowler" },
                            { "over": 2, "ball": 5, "batterId": "3", "bowlerId": "102", "runs": 1, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Quick single" },
                            { "over": 2, "ball": 6, "batterId": "4", "bowlerId": "102", "runs": 1, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Keeps the strike with a single" },

                            // --- OVER 3: Bowler ID 103 (Batter 4 vs Bowler 103) ---
                            { "over": 3, "ball": 1, "batterId": "4", "bowlerId": "103", "runs": 6, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "SIX! Straight back over the bowler" },
                            { "over": 3, "ball": 2, "batterId": "4", "bowlerId": "103", "runs": 0, "isExtra": false, "extraType": null, "isWicket": true, "wicketType": "run-out", "description": "OUT! Great throw from the deep, Run Out" },
                            { "over": 3, "ball": 3, "batterId": "5", "bowlerId": "103", "runs": 4, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Edged and goes for FOUR" },
                            { "over": 3, "ball": 4, "batterId": "5", "bowlerId": "103", "runs": 2, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Pushed to long-off for two" },
                            { "over": 3, "ball": 5, "batterId": "5", "bowlerId": "103", "runs": 1, "isExtra": true, "extraType": "byes", "isWicket": false, "wicketType": null, "description": "Too wide" },
                            { "over": 3, "ball": 5, "batterId": "5", "bowlerId": "103", "runs": 0, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Swing and a miss" },
                            { "over": 3, "ball": 6, "batterId": "5", "bowlerId": "103", "runs": 4, "isExtra": false, "extraType": null, "isWicket": false, "wicketType": null, "description": "Finishes with a BOUNDARY!" }
                        ]
                    },
                    {
                        "id": 1766582602783,
                        "round": 1,
                        "team1Id": "2",
                        "team2Id": "1",
                        "venue": "SMC",
                        "type": "League",
                        "date": "2026-01-08",
                        "time": "18:55",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766582616799,
                        "round": 1,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "League",
                        "date": "2026-01-09",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766544416799,
                        "round": 2,
                        "team1Id": "1",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Quarter Final",
                        "date": "2026-01-10",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766512416799,
                        "round": 2,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Quarter Final",
                        "date": "2026-01-11",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 176654446799,
                        "round": 3,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Semi Final",
                        "date": "2026-01-12",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 17665966799,
                        "round": 3,
                        "team1Id": "1",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Semi Final",
                        "date": "2026-01-13",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 56465966799,
                        "round": 4,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Final",
                        "date": "2026-01-14",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    }
                ]
            },
            {
                "tournamentId": Date.now() + 1,
                "tournamentName": "SSK 6",
                "type": "Round Robin",
                "venue": "SMC",
                "startDate": "2025-01-01",
                "endDate": "2025-01-22",
                "noOfTeams": 3,
                "playersPerTeam": 2,
                "defaultOvers": 3,
                "players": [],
                "teams": [
                    {
                        "teamId": 0,
                        "teamName": "tyu",
                        "captain": "Kalp",
                        "players": [
                            {
                                "name": "Kalp",
                                "specialization": "Batsman",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": true
                            },
                            {
                                "name": "Smit",
                                "specialization": "All-Rounder",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": false
                            }
                        ]
                    },
                    {
                        "teamId": 1,
                        "teamName": "bhu",
                        "captain": "Prit",
                        "players": [
                            {
                                "name": "Prit",
                                "specialization": "Bowler",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": true
                            },
                            {
                                "name": "Harsh",
                                "specialization": "Bowler",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": false
                            }
                        ]
                    },
                    {
                        "teamId": 2,
                        "teamName": "POY",
                        "captain": "Parthik",
                        "players": [
                            {
                                "name": "Parthik",
                                "specialization": "All-Rounder",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": true
                            },
                            {
                                "name": "Jayesh",
                                "specialization": "Wicket Keeper",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": false
                            }
                        ]
                    }
                ],
                "matches": [
                    {
                        "id": 1766582587683,
                        "round": 1,
                        "team1Id": "1",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "League",
                        "date": "2025-01-07",
                        "time": "18:55",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766582602783,
                        "round": 1,
                        "team1Id": "2",
                        "team2Id": "1",
                        "venue": "SMC",
                        "type": "League",
                        "date": "2025-01-08",
                        "time": "18:55",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766582616799,
                        "round": 1,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "League",
                        "date": "2025-01-09",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766544416799,
                        "round": 2,
                        "team1Id": "1",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Quarter Final",
                        "date": "2025-01-10",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766512416799,
                        "round": 2,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Quarter Final",
                        "date": "2025-01-11",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 176654446799,
                        "round": 3,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Semi Final",
                        "date": "2025-01-12",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 17665966799,
                        "round": 3,
                        "team1Id": "1",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Semi Final",
                        "date": "2025-01-13",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 56465966799,
                        "round": 4,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Final",
                        "date": "2025-01-14",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    }
                ]
            },
            {
                "tournamentId": Date.now() + 2,
                "tournamentName": "IPL 16",
                "type": "Round Robin",
                "venue": "India",
                "startDate": "2025-05-01",
                "endDate": "2025-05-22",
                "noOfTeams": 3,
                "playersPerTeam": 2,
                "defaultOvers": 3,
                "players": [],
                "teams": [
                    {
                        "teamId": 0,
                        "teamName": "tyu",
                        "captain": "Kalp",
                        "players": [
                            {
                                "name": "Kalp",
                                "specialization": "Batsman",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": true
                            },
                            {
                                "name": "Smit",
                                "specialization": "All-Rounder",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": false
                            }
                        ]
                    },
                    {
                        "teamId": 1,
                        "teamName": "bhu",
                        "captain": "Prit",
                        "players": [
                            {
                                "name": "Prit",
                                "specialization": "Bowler",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": true
                            },
                            {
                                "name": "Harsh",
                                "specialization": "Bowler",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": false
                            }
                        ]
                    },
                    {
                        "teamId": 2,
                        "teamName": "POY",
                        "captain": "Parthik",
                        "players": [
                            {
                                "name": "Parthik",
                                "specialization": "All-Rounder",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": true
                            },
                            {
                                "name": "Jayesh",
                                "specialization": "Wicket Keeper",
                                "runsScored": 0,
                                "catches": 0,
                                "wickets": 0,
                                "isCaptain": false
                            }
                        ]
                    }
                ],
                "matches": [
                    {
                        "id": 1766582587683,
                        "round": 1,
                        "team1Id": "1",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "League",
                        "date": "2025-11-01",
                        "time": "18:55",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766582602783,
                        "round": 1,
                        "team1Id": "2",
                        "team2Id": "1",
                        "venue": "SMC",
                        "type": "League",
                        "date": "2025-01-08",
                        "time": "18:55",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766582616799,
                        "round": 1,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "League",
                        "date": "2025-01-09",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766544416799,
                        "round": 2,
                        "team1Id": "1",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Quarter Final",
                        "date": "2025-01-10",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 1766512416799,
                        "round": 2,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Quarter Final",
                        "date": "2025-01-11",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 176654446799,
                        "round": 3,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Semi Final",
                        "date": "2025-01-12",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 17665966799,
                        "round": 3,
                        "team1Id": "1",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Semi Final",
                        "date": "2025-01-13",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    },
                    {
                        "id": 56465966799,
                        "round": 4,
                        "team1Id": "2",
                        "team2Id": "0",
                        "venue": "SMC",
                        "type": "Final",
                        "date": "2025-01-14",
                        "time": "21:53",

                        "totalOvers": 3,
                        "team1RunsScored": 200,
                        "team2RunsScored": 200,
                        "team1wickets": 5,
                        "team2wickets": 7,
                        "wonByTeamId": "1",
                        "timeline": []
                    }
                ]
            }
        ]);
    }, []);


    const updateFormData = (newData) => {
        // If newData is an array (the whole list), save it directly
        if (Array.isArray(newData)) {
            setFormData(newData);
        } else {
            // Logic for adding a single new tournament
            setFormData(prev => [...prev, newData]);
        }
    };

    const isLoggedIn = sessionStorage.getItem('loggedIn') === 'true';

    return (
        <>
            {/* Now useLocation works because AppContent is inside <Router> */}
            {shouldShowNavbar && <AppNavbar />}

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/createAccount" element={<CreateAccount />} />
                <Route path="/tournamentDetails/:id" element={<TournamentDetails formData={formData} />} />
                <Route path="/tournamentDetails/:tournamentId/matchTimeline/:matchId" element={<MatchTimeline formData={formData} />} />
                <Route path="/tournaments" element={<TournamentList formData={formData} />} />

                <Route element={<ProtectedRoute adminOnly={false} />}>
                    <Route path="/" element={isLoggedIn ? <Home /> : <Navigate to="/login" replace />} />
                    <Route path="/user" element={isLoggedIn ? <User formData={formData} /> : <Navigate to="/login" replace />} />
                </Route>

                <Route element={<ProtectedRoute adminOnly={true} />}>
                    <Route path="/admin" element={<Admin formData={formData} />} />
                    <Route path="/admin/addTournament" element={<AddTournamentMain formData={formData}
                        updateFormData={updateFormData} />} />
                    <Route path="/admin/editTournament" element={<EditTournamentMain formData={formData}
                        updateParentFormData={updateFormData} />} />
                </Route>
            </Routes>
        </>
    );
}

function App() {
    return (
        // 2. Wrap the whole app in Snackbar and Router at the top level
        <SnackbarProvider>
            <Router>
                <AppContent />
            </Router>
        </SnackbarProvider>
    );
}

export default App;