import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "./Home.css";

const Home = () => {
  return (
    <>
      <Container>
        <Row className="mt-5 g-3">
          <Col xs={12} sm={6} md={4} lg={3}> <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/736x/ca/70/7f/ca707f4dcc42473743fb1d65e3d12e45.jpg" />
      <Card.Body>
        <Card.Title>Laptop</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></Col>
    <Col xs={12} sm={6} md={4} lg={3}> <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/736x/77/bb/58/77bb584d7313eb31d40afa9a76b3c8d9.jpg" />
      <Card.Body>
        <Card.Title>Smartphone</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></Col>
    <Col xs={12} sm={6} md={4} lg={3}> <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/736x/6e/79/b0/6e79b09bfbb9ed0fc58ac5875648c0dd.jpg" />
      <Card.Body>
        <Card.Title>Earbuds</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></Col>
    <Col xs={12} sm={6} md={4} lg={3}> <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/736x/56/ba/83/56ba83a4120c89af29b2d556da67b122.jpg" />
      <Card.Body>
        <Card.Title>Headphones</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></Col>
    <Col xs={12} sm={6} md={4} lg={3}> <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/736x/c2/cb/3c/c2cb3c24007fb8312da7254d63832ca1.jpg" />
      <Card.Body>
        <Card.Title>Speaker</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></Col>
    <Col xs={12} sm={6} md={4} lg={3}> <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/1200x/72/40/a7/7240a7ffe87560b832c3bd5ec7331f6f.jpg" />
      <Card.Body>
        <Card.Title>Smart Tv</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></Col>
    <Col xs={12} sm={6} md={4} lg={3}> <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/736x/fe/57/3c/fe573c3d24f9c8537c0d5cce778b3cec.jpg" />
      <Card.Body>
        <Card.Title>Soundbar</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></Col>
    <Col xs={12} sm={6} md={4} lg={3}  > <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/1200x/00/8b/b8/008bb858f0d9a9e5387f9ff80801fcf4.jpg" />
      <Card.Body>
        <Card.Title>Ps5</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></Col>
          
        </Row>
      </Container>
    </>
  );
};

export default Home;
