export const isStepValid = (formData, currentStep) => {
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
            return (
                team.players.length === parseInt(formData.playersPerTeam) &&
                team.players.every(p => p.name?.trim().length > 2 && p.specialization!="") &&
                team.captain!="")
        }
        )];
    }
    else if (currentStep == 4) { // Match Schedule
        return [4, formData.matches.length > 0 &&
            formData.matches.every(m => m.team1Id && m.team2Id && m.date && m.time && m.venue && m.totalOvers >= 1 && m.type)];
    }
    else {
        return [-1, true];
    }
};

export const getErrorMessage = (errorInStep) => {
    switch (errorInStep) {
        case 1: return "Please fill in all mandatory fields in Tournament page";
        case 2: return "Please fill in all mandatory fields in Teams page";
        case 3: return "Please fill in all mandatory fields in Players page";
        case 4: return "Please fill in all mandatory fields in Schedule page";
        default: return "Please fill in all mandatory fields";
    }
};