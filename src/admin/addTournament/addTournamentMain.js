import { useEffect, useState } from "react";
import Stepper from "../../stepper/stepper";
import AddTournamentContent from "./addTournamentContent/addTournamentContent";
import './addTournamentMain.css';
import { useNavigate } from "react-router-dom";
import { useSnackbar } from "../../snackbar/snackbar";
import { isStepValid, getErrorMessage} from "../../helperFunctions";

const AddTournamentMain = ({ formData, updateFormData }) => {
    let steps = ["Tournament", "Teams", "Player", "Match Schedule"];
    let [currentStep, setCurrentStep] = useState(1);
    let noOfSteps = steps.length;
    let [maxTraversed, setMaxTraversed] = useState(currentStep);
    const navigate = useNavigate();
    const { showSnackbar } = useSnackbar();

    let [localForm, setLocalForm] = useState({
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
    });

    useEffect(()=>{console.log("initial ", localForm);},[])

    const reduceTeams=()=>{
        const targetCount = parseInt(localForm.noOfTeams) || 0;
        //console.log(formData.teams.length, targetCount);
        if (localForm.teams.length > targetCount) {
            // If user decreased the count, remove the extra teams from the end
            const truncatedTeams = localForm.teams.slice(0, targetCount);
            updateLocalForm({ teams: truncatedTeams });
            alert('Some teams are removed as a result of reduction in total teams');
        }

        if (localForm.matches.length > 0) {
            updateLocalForm({ matches: [] });
            alert('The exsisting match schedule is reseted');
        }
    }

    const nextStep = () => {
        let checkValidity = isStepValid(localForm, currentStep);
        console.log(checkValidity);

        if (checkValidity[1]) {
            console.log(currentStep);
            if(currentStep==2){
                reduceTeams();
            }
            
            if (currentStep < noOfSteps) setCurrentStep(prev => prev + 1);
            else if (currentStep == noOfSteps) {
                if(formData.every((e)=> e.tournamentId!=localForm.tournamentId)) updateFormData([...formData, localForm]);
                showSnackbar("Tournament created successfully", "success");
                navigate('/admin', { replace: true });
            }
        } else {
            const message = getErrorMessage(checkValidity[0]);
            showSnackbar(message, 'error');
            
        }
    };

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(prev => prev - 1);
    };

    const updateLocalForm = (newData) =>{
        console.log(localForm, newData);
        if (Array.isArray(newData)) {
            setLocalForm(newData);
        } else {
            // localForm.tournamentName = newData.tournamentName;
            console.log(localForm.tournamentName, newData);
            setLocalForm((prev)=>{return {
                ...prev,
                ...newData
            }});
        }
        setTimeout(()=>{console.log(localForm, newData)},2000);
    }

    // useEffect(() => {
    //     console.log("%%%% ",formData);
    //     const targetCount = parseInt(formData.playersPerTeam) || 0;
    //     let flag = false;
    //     formData.teams.forEach(team => {
    //         if (targetCount < team.players.length) {
    //             team.players = team.players.slice(0, formData.playersPerTeam);
    //             flag = true;
    //         }
    //     });
    //     if (flag) {
    //         updateFormData({ teams: formData.teams });
    //         alert('The team combination has changed');
    //     }

    // }, [formData.playersPerTeam]);

    useEffect(() => {
        if (currentStep > maxTraversed) {
            setMaxTraversed(currentStep);
        }
    }, [currentStep]);

    const handleStepChange = (stepNumber) => {
        setCurrentStep(stepNumber);
    };

    return <>
        {currentStep == noOfSteps + 1 ? (
            // What to show when the tournament setup is finished
            <div className="finish-screen">
                <h3>Tournament Created Successfully!</h3>
                {/* You could add a 'Back to Dashboard' button here */}
            </div>
        ) : (
            // What to show during the steps
            <>
                <Stepper
                    activeStep={currentStep}
                    steps={steps}
                    onStepClick={handleStepChange}
                    maxTraversed={maxTraversed}
                />

                <AddTournamentContent
                    currentStep={currentStep}
                    formData={localForm}
                    updateFormData={updateLocalForm}
                    mainForm={formData}
                    updateMainForm={updateFormData}
                />

                <div className="stepper-navigation">
                    <button
                        className="nav-btn btn-prev"
                        onClick={prevStep}
                        disabled={currentStep === 1}
                    >
                        ← Previous
                    </button>

                    <button
                        className="nav-btn"
                        onClick={nextStep}
                        disabled={!isStepValid(localForm, currentStep)}
                        style={{ opacity: isStepValid(localForm, currentStep) ? 1 : 0.5 }}
                    >
                        {currentStep === noOfSteps ? 'Save' : 'Next →'}
                    </button>
                </div>
            </>
        )}
    </>
}

export default AddTournamentMain;