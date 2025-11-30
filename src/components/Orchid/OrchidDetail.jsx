import React from 'react';
import { useParams, Link } from 'react-router';
import { Card, Button, Row, Col, Badge } from 'react-bootstrap';
import { FaArrowLeft, FaHome, FaEnvelope, FaSeedling } from 'react-icons/fa';
import ListOfOrchids from './ListOfOrchids';

export default function OrchidDetail() {
  const { id } = useParams();
  const orchid = ListOfOrchids.find(orchid => orchid.id === parseInt(id));

  if (!orchid) {
    return (
      <>
        <div className="container py-5">
          <div className="text-center">
            <h2>Orchid Not Found</h2>
            <p>The orchid you're looking for doesn't exist.</p>
            <Link to="/">
              <Button variant="primary">Back to Home</Button>
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="container py-5 mt-5  orchid-detail-page">
        <div className="mb-4 ps-2">
          <Link to="/" className="text-decoration-none">
            <Button variant="outline-secondary" size="sm">
              <FaArrowLeft className="me-2" />
              Back to Collection
            </Button>
          </Link>
        </div>
        
        <Row>
          <Col lg={6} className="mb-4">
            <Card className="border-0 shadow">
              <Card.Img 
                variant="top" 
                src={orchid.image} 
                alt={orchid.name}
                style={{maxHeight: '450px', objectFit: 'cover'}}
              />
            </Card>
          </Col>
          
          <Col lg={6}>
            <div className="ps-lg-5 pe-lg-4">
              <h1 className="mb-3">{orchid.name}</h1>
              
              <div className="mb-4">
                <Badge bg="info" className="me-2 mb-2">
                  ID: {orchid.id}
                </Badge>
                <Badge bg="success" className="mb-2">
                  Origin: {orchid.origin}
                </Badge>
              </div>
              
              <Card className="mb-4">
                <Card.Body>
                  <Card.Title>Description</Card.Title>
                  <Card.Text className="lead">
                    {orchid.description}
                  </Card.Text>
                </Card.Body>
              </Card>
              
              <div className="d-grid gap-2 d-md-block">
                <Link to="/">
                  <Button variant="primary" size="lg" className="me-2">
                    View All Orchids
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline-primary" size="lg">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </div>
      
    </>
  );
} 