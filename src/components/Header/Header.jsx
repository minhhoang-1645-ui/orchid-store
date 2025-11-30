import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container, Form, FormControl, Button, NavDropdown } from "react-bootstrap";
import { Link } from "react-router";
import { FaLeaf, FaSearch } from "react-icons/fa";
import DarkMode from "../DarkMode/DarkMode";
import "./Header.css";

export default function Header({ theme, toggleTheme }) {
  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${search}`);
  };

  return (
    <Navbar
      expand="md"
      className={`main-navbar px-2 ${scrolled ? "scrolled" : "transparent"} ${theme}`}
      style={{ minHeight: 64 }}
      fixed="top"
    >
      <Container fluid className="px-0">
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center fw-bold" style={{ fontSize: 22, letterSpacing: 1 }}>
          <FaLeaf style={{ color: '#43e97b', fontSize: 28, marginRight: 8 }} />
          Orchid Store
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar-nav" />
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="ms-auto align-items-center" style={{ fontWeight: 500 }}>
            <Nav.Link as={Link} to="/" className="mx-2">Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className="mx-2">Highlight Categories</Nav.Link>
            <Nav.Link as={Link} to="/list" className="mx-2">Orchids List</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="mx-2">Contact</Nav.Link>
            <Form className="d-flex align-items-center ms-3" onSubmit={handleSearch} style={{ minWidth: 180 }}>
              <FormControl
                type="search"
                placeholder="Search..."
                className="me-1"
                aria-label={`search-input me-1 ${theme === 'dark' ? 'dark' : 'light'}`}
                value={search}
                onChange={e => setSearch(e.target.value)}
                
              />
              <Button variant="outline-primary" type="submit" style={{ borderRadius: 18, padding: '0.375rem 0.75rem', fontSize: 17, border: 'none', background: 'none', color: theme === 'dark' ? '#545c54' : '#545c54',  transition: 'background 0.3s ease' }}>
                <FaSearch />
              </Button>
            </Form>
            <DarkMode theme={theme} toggleTheme={toggleTheme} />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
} 