import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';


const Header = () => {
  return (
     <Navbar bg="dark" data-bs-theme="dark" className='p-4'>
        <Container>
          <Navbar.Brand href="#home" className='fs-3'>Navbar</Navbar.Brand>
          <Nav className="ms-auto fs-5  ">
            {/* <Nav.Link href="/ " className='me-3'>Home</Nav.Link>
            <Nav.Link href="/about " className='me-3'>About</Nav.Link>
            <Nav.Link href="/contact" className='me-3'>Contact</Nav.Link>
            <Nav.Link href="/blog" className='me-3'>Blog</Nav.Link> */}

            <Link to={"/"}className='me-5 text-light 'style={{textDecoration:"none"}}>Home</Link>
            <Link to={"/about"}className='me-5 text-light'style={{textDecoration:"none"}}>About</Link>
            <Link to={"/contact"}className='me-5 text-light'style={{textDecoration:"none"}}>Contact</Link>
            <Link to={"/blog"}className='me-5 text-light'style={{textDecoration:"none"}}>Blog</Link>
            
            
          </Nav>
        </Container>
      </Navbar>
  )
}

export default Header
