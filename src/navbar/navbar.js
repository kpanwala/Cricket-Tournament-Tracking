import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './navbar.css'
import { useNavigate } from 'react-router-dom';

function AppNavbar() {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault(); 
    sessionStorage.setItem('loggedIn', 'false');
    sessionStorage.removeItem('isAdmin');
    navigate('/login');
  };

  return (
    <>
      <Navbar className="custom-navbar liquid-glass" expand="lg" data-bs-theme="light">
      <Container>
        <Navbar.Brand href="/">Cricket11</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/tournaments">Tournaments</Nav.Link>
            { sessionStorage.getItem('isAdmin') === 'true' && (
              <>
                
                <Nav.Link href="/admin/addTournament">Add Tournament</Nav.Link>
                <Nav.Link href="/admin/editTournament">Edit a Tournament</Nav.Link>
              </>
            ) }
            <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  );
}

export default AppNavbar;