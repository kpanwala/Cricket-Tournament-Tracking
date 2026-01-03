1. Required Screens (User Interface)To cover all the functionalities you mentioned, you will need approximately 10-12 core screens.
A. 
Tournament & Team Management Dashboard: Overview of ongoing tournaments, upcoming matches, and quick links to create new ones.

Create Tournament Screen: Form to enter tournament name, logo, banner, city, dates, and "Tournament Structure" (Knockout vs. Round Robin).

Team & Player Entry Screen: 
* Add team names and captains.
Player profiles: Name, Role (Batsman, Bowler, All-rounder, Wicket-keeper).
Schedule/Fixtures Screen: Calendar view where you can drag-and-drop teams to specific dates, times, and venues.

B. 
Live Scoring (The "Admin" Scorer)Match Setup Screen: Before the match starts, select the Playing XI, identify the openers and the opening bowler.
Main Scoring Dashboard: This is your "Replica" screen. It needs:
Action Buttons: 0, 1, 2, 3, 4, 6, Wide, No Ball, Bye, Leg Bye, Wicket.
Strike Toggle: Button to manually change the batsman on strike.
Wicket Popup: When a wicket falls, a popup to select the "Dismissal Type" (Bowled, Caught, Run Out, etc.) and the "New Batsman.
"Undo/Edit Ball: Crucial for admins to correct mistakes in real-time.

C. Public View & AnalyticsLive Scorecard: Public-facing view of the match ball-by-ball.
Points Table: Automatically updated table showing Wins, Losses, Points, and NRR.
Tournament Leaders (Matrix):Orange Cap/Most Runs: Sorted list of top batters.
Purple Cap/Most Wickets: Sorted list of top bowlers.
Best Fielder: Based on catches and run-outs.
MVP (Most Valuable Player): A calculated rank based on a weighted point system (e.g., 1 run = 1 pt, 1 wicket = 20 pts, 1 catch = 5 pts).

2. The Logic Layer (Rules & NRR)Net Run Rate (NRR) Formula 
The NRR is the most critical calculation for your points table.
$$NRR = \left( \frac{\text{Total Runs Scored}}{\text{Total Overs Faced}} \right) - \left( \frac{\text{Total Runs Conceded}}{\text{Total Overs Bowled}} \right)$$
Important Rule for App Logic: If a team is all out before their allotted overs (e.g., all out in 15 overs in a 20-over match), the calculation must use the full 20 overs for the "Overs Faced" part of the formula.

Match Points Logic
You should implement a "Tie-Breaker" function:
Win: 2 Points.
Loss: 0 Points.
No Result/Abandoned: 1 Point each.
Tie: Trigger "Super Over" UI. If Super Over is also a tie, assign 1 point each.