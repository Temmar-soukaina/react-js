import React from 'react';
import { Navbar, Container, Nav, Card, Row, Col } from 'react-bootstrap';
import './App.css'; // importe ton fichier CSS

function App() {
  return (
    <>
      <div className="App colorful-background">
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">React Bootstrap App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
              <Nav.Link href="#pricing">Pricing</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        <Container className="mt-4">
          <h1>Bienvenue sur React Bootstrap</h1>
          <Row>
            {[1, 2, 3].map((num) => (
              <Col md={4} key={num} className="mb-3">
                <Card>
                  <Card.Body>
                    <Card.Title>Carte {num}</Card.Title>
                    <Card.Text>Ceci est la carte numéro {num}.</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
