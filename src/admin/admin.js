import { useNavigate } from "react-router-dom";
import TournamentList from "../schedule/listTournaments";

const Admin = ({formData}) =>{

    return <TournamentList formData={formData}/>
}

export default Admin;