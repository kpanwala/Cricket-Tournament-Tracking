import showSnackbar from './stepper/stepper.js';

export const isStepValid = (formData, currentStep) => {
    console.log(formData, (
        formData.tournamentName.trim().length>2 &&
        formData.venue.trim().length>2 &&
        formData.startDate &&
        formData.endDate &&
        formData.noOfTeams > 1 &&
        formData.playersPerTeam >= 2 &&
        formData.defaultOvers >= 1
    ));
    if (currentStep == 1) {
        // Tournament Details
        return [1, (
            formData.tournamentName.trim().length>2 &&
            formData.venue.trim().length>2 &&   
            formData.startDate &&
            formData.endDate &&
            formData.noOfTeams > 1 &&
            formData.playersPerTeam >= 2 &&
            formData.defaultOvers >= 1
        )];
    }
    else if (currentStep == 2) { // Team Details
        // Check if every team has a name and at least one player (or match your rules)
        return [2, (
            formData?.teams?.length === parseInt(formData?.noOfTeams) &&
            formData?.teams?.every(team => team.teamName.trim().length > 2)
        )];
    }
    else if (currentStep == 3) { // Player Details
        // Ensure every team has the required number of players added
        return [3, formData.teams.every(team => {
            console.log(team, team.players.length, formData.playersPerTeam,
                team.players.every(p => p.name?.trim() && p.specialization),
                team.captain.length > 0);
            return (
                team.players.length === parseInt(formData.playersPerTeam) &&
                team.players.every(p => p.name?.trim() && p.specialization) &&
                team.captain.length > 0)
        }
        )];
    }
    else if (currentStep == 4) { // Match Schedule
        return [4, formData.matches.length > 0 &&
            formData.matches.every(m => m.team1Id && m.team2Id && m.date && m.time && m.venue && m.totalOvers >= 1 && m.type)];
    }
    else if (currentStep == 5) {
        return [-1, true];
    }
    else {
        return [-1, true];
    }
};

export const showErrorPerStep = (errorInStep) => {
    console.log("^^^", errorInStep);
    switch (errorInStep) {
        case 1:
            showSnackbar("Please fill in all mandatory fields in Tournament page", "error");
            break;
        case 2:
            showSnackbar("Please fill in all mandatory fields in Teams page", "error");
            break;
        case 3:
            showSnackbar("Please fill in all mandatory fields in Players page", "error");
            break;
        case 4:
            showSnackbar("Please fill in all mandatory fields in Schedule page", "error");
            break;
        default:
            showSnackbar("Please fill in all mandatory fields", "error");
            break;
    }
}