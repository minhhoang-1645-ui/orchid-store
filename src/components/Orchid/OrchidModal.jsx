import React from "react";
import { Modal, Button } from "react-bootstrap";

export default function OrchidModal({ show, handleClose, orchid }) {
  if (!orchid) return null;
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{orchid.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <img src={orchid.image} alt={orchid.name} className="img-fluid mb-3" />
        <p><strong>Description:</strong> {orchid.description}</p>
        <p><strong>Origin:</strong> {orchid.origin}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}