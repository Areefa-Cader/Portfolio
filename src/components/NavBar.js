
import { useState, useEffect } from "react";
import { Navbar , Container, Nav} from "react-bootstrap";
import logo from '../assets/img/logo1.png';
import icon1 from '../assets/icon/nav-home.svg';
import icon2 from '../assets/icon/nav-skill.svg';
import icon3 from '../assets/icon/nav-project.svg';
import icon4 from '../assets/icon/logos--google-gmail.svg';
import icon5 from '../assets/icon/logos--linkedin-icon.svg';
import icon6 from '../assets/icon/uiw--github.svg';


export const NavBar = () =>{
  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(()=>{
    const onScroll = ()=>{
       if(window.scrollY > 50){
      setScrolled(true);
    }else{
      setScrolled(false);
    }
    }
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener(scrolled, onScroll);
   
  },[])

  const onUpdateActiveLink = (value) => {
    setActiveLink(value);
  }
    return(
        <Navbar expand="lg" className={scrolled ? "scrolled" : ""}>
      <Container>
        <Navbar.Brand href="#home">
          <img src={logo} alt="logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav">
          <span className="navbar-toggler-icon"></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home" className={activeLink === 'home'? 'active navbar-link' : 'navbar-link'} onClick={()=>onUpdateActiveLink('home')}> <img src={icon1} alt="" /> Home </Nav.Link>
            <Nav.Link href="#skills" className={activeLink === 'skills'? 'active navbar-link' : 'navbar-link'} onClick={()=>onUpdateActiveLink('skills')}><img src={icon2} alt="" />Skills</Nav.Link>
            <Nav.Link href="#projects" className={activeLink === 'projects'? 'active navbar-link' : 'navbar-link'} onClick={()=>onUpdateActiveLink('projects')}><img src={icon3} alt="" /> Projects</Nav.Link>
           
          </Nav>
          <span className="navbar-text">
            <div className="social-icon">
              <a href="#"><img src={icon4} alt="" /></a>
              <a href="#"><img src={icon5} alt="" /></a>
              <a href="#"><img src={icon6} alt="" /></a>
              
            </div>
            <button className="vvd" onClick={()=>console.log('connect')}>
              <span>
                  Let's Connect
              </span>
              
            </button>
          </span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    )
    
}