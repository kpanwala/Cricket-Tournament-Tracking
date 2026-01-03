import AddTournamentDetails from "./addTournamentDetails/addTournamentDetails";
import AddTeamDetails from "./addTeamDetails/addTeamDetails";
import AddPlayerDetails from "./addPlayerDetails/addPlayerDetails";
import AddMatchSchedule from "./addMatchSchedule/addMatchSchedule";

const AddTournamentContent = ({currentStep, formData, updateFormData, mainForm={}, updateMainForm =()=>{}})=>{
        

    const renderStepContent = () => {
        switch(currentStep) {
            case 1: return <AddTournamentDetails data={formData} update={updateFormData} />;
            case 2: return <AddTeamDetails data={formData} update={updateFormData} />;
            case 3: return <AddPlayerDetails data={formData} update={updateFormData}/>;
            case 4: return <AddMatchSchedule data={formData} update={updateFormData} mainForm={mainForm} updateMainForm={updateMainForm}/>;
            case 5: return <>Tournament created</>;
        }
    };

    return (
    <div className="form-content-area">
        {renderStepContent()}
    </div>)
}

export default AddTournamentContent;