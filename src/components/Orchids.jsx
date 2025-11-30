import React from "react";
import ListOfOrchids from "./Orchid/ListOfOrchids";
import { Row, Col, Navbar, Nav, Container } from "react-bootstrap";
import { FaHome, FaEnvelope } from "react-icons/fa";
import OrchidCard from "./Orchid/OrchidCard";
import { Link } from "react-router";

export default function Orchids() {
  return (
    <>
      <div className="container p-5 m-5">
        <h2 className="mb-4 text-center">Orchid Collection</h2>
        <Row className="g-4">
          {ListOfOrchids.map((orchid) => (
            <Col md={4} key={orchid.id} className=" d-flex">
              <div className="w-100 h-100">
              <OrchidCard orchid={orchid} />

              </div>
            </Col>
          ))}
        </Row>
      </div>
    </>
  );
}