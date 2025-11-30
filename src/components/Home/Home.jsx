import React, { useState } from 'react';
import { Row, Col, Button } from "react-bootstrap";
import ListOfOrchids from '../Orchid/ListOfOrchids';
import OrchidCard from '../Orchid/OrchidCard';
import HeroCarousel from '../HeroCarousel/HeroCarousel';
import CategoryGrid from '../CategoryGrid/CategoryGrid';
import { useOutletContext } from 'react-router';
import './Home.css';




const CARDS_PER_PAGE = 8;

export default function Home() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(ListOfOrchids.length / CARDS_PER_PAGE);
  const orchidsToShow = ListOfOrchids.slice(page * CARDS_PER_PAGE, (page + 1) * CARDS_PER_PAGE);
  const { theme } = useOutletContext();

  return (
    <>
      <HeroCarousel />
      <CategoryGrid />
      <div className={`container home-wrapper ${theme} `} id="orchids">
        
        <div className="text-center mb-5 mt-5 py-4 welcome-section">
          <h1 className="display-4 mb-3">Welcome to Our Orchid Collection</h1>
          <p className="lead text-muted ">
            Discover the beauty and diversity of orchids from around the world
          </p>
        </div>
        <Row className="orchid-grid-row mt-4 mb-5">
          {orchidsToShow.map((orchid) => (
            <Col key={orchid.id} xs={12} md={6} xl={3} className="d-flex">
              <OrchidCard orchid={orchid} />
            </Col>
          ))}
        </Row>
        {totalPages > 1 && (
          <div className="d-flex justify-content-center align-items-center mt-4 gap-2">
            <Button
              variant="outline-primary"
              size="sm"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>
            <span className="mx-2">Page {page + 1} of {totalPages}</span>
            <Button
              variant="outline-primary"
              size="sm"
              disabled={page === totalPages - 1}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        )}
       <div>
        
       </div>

        <div style={{ marginBottom: '3.5rem' }}></div>
      </div>
    </>
  );
}