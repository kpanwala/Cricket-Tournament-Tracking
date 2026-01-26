import React, { useState } from 'react';
import Stepper from '../../stepper/stepper';
import AddTournamentContent from '../addTournament/addTournamentContent/addTournamentContent';
import { useSnackbar } from '../../snackbar/snackbar';
import { isStepValid, getErrorMessage } from '../../helperFunctions';

const EditTournamentMain = ({ formData, updateParentFormData }) => {
    // 1. Local state to manage which tournament is being edited
    const [selectedTournament, setSelectedTournament] = useState(null);
    const [currentStep, setCurrentStep] = useState(1);
    const { showSnackbar } = useSnackbar();
    
    // 2. Action to start editing
    const handleEditClick = (tournament) => {
        // Deep clone to isolate the edit
        setSelectedTournament(JSON.parse(JSON.stringify(tournament)));
        setCurrentStep(1);
    };

    const updateLocalTournament = (newData) => {
        setSelectedTournament(prev => {
            const updated = { ...prev, ...newData };
            // console.log("Local Edit Update:", updated); // Good for learning/debugging
            return updated;
        });
    };

    const reduceTeams = () => {
        const targetCount = parseInt(selectedTournament.noOfTeams) || 0;
        const currentTeams = selectedTournament.teams || [];
    
        if (currentTeams.length > targetCount) {
            const updatedTeams = currentTeams.slice(0, targetCount);
            
            const updates = {
                teams: updatedTeams
            };
    
            if (selectedTournament.matches && selectedTournament.matches.length > 0) {
                updates.matches = [];
                alert('The existing match schedule is reset because the number of teams changed.');
            }
            updateLocalTournament(updates);
            
            alert(`Reduced to ${targetCount} teams.`);
        }   
    };

    let increaseStep=()=>{ 
        if (currentStep === 1) {
            reduceTeams();
        }
        setCurrentStep(prev => prev + 1);
    }

    const handleSave = () => {
        let result = isStepValid(selectedTournament,currentStep);
        if(result[1]){
            const updatedMasterList = formData.map(t => {
                if (t.tournamentId === selectedTournament.tournamentId) {
                    return selectedTournament;
                }
                return t;
            });

            updateParentFormData(updatedMasterList);
            showSnackbar("Changes saved successfully!", "success");
            setSelectedTournament(null);
        }
        else{
            const message = getErrorMessage(result[0]);
            showSnackbar(message, 'error');
        }
    };

    // If no tournament is selected, show the list
    if (!selectedTournament) {
        return (
            <div className="container mt-4">
                <h2>Select tournament to edit</h2>
                <div className="row">
                    {formData.map((t, idx) => (
                        <div key={idx} className="col-md-4 mb-3">
                            <div className="card custom-team-card" style={{ cursor: 'pointer' }} onClick={() => handleEditClick(t)}>
                                <div className="card-header text-success">
                                    {t.tournamentName}
                                </div>
                                <div className="card-body">
                                    <p className="small text-muted mb-1">Venue: {t.venue}</p>
                                    <p className="small text-muted">Teams: {t.noOfTeams}</p>
                                    <button className="btn btn-sm btn-outline-success w-100">Edit Details</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // If a tournament IS selected, show the Stepper UI
    return (
        <div className="form-step">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>Editing: {selectedTournament.tournamentName}</h3>
                <button className="btn btn-sm btn-secondary" onClick={() => setSelectedTournament(null)}>
                    Cancel Edit
                </button>
            </div>

            {/* Reuse your Stepper and Content components */}
            <Stepper 
                activeStep={currentStep} 
                steps={["Details", "Teams", "Players", "Schedule"]} 
                onStepClick={(step) => setCurrentStep(step)} 
            />

            <AddTournamentContent 
                currentStep={currentStep} 
                formData={selectedTournament} 
                updateFormData={updateLocalTournament} // Update local copy so UI reflects typing
            />

            {/* Your Stepper Navigation (Next/Prev buttons) here */}
            <div className="stepper-navigation mt-4">
                <button className="nav-btn btn-prev" onClick={() => setCurrentStep(prev => prev - 1)} disabled={currentStep === 1}>
                    ← Previous
                </button>
                <button className="nav-btn" 
                    onClick={() => {
                        if (currentStep === 4) {
                            handleSave();
                        } else {
                            increaseStep(); // Move to next step
                        }
                    }}
>
                    {currentStep === 4 ? 'Save Changes' : 'Next →'}
                </button>
            </div>
        </div>
    );
};

export default EditTournamentMain;