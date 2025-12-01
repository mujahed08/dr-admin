import React from 'react'
import { Link } from "react-router-dom";
import { Nav, Col, Row, Container } from 'react-bootstrap';

export default () => {
    return (
        <div>            
            <Container>
                <Row className="justify-content-md-center">
                    <Col md="8" className="mt-5">
                        <Col className="p-2">
                            
                            <Nav variant="tabs" defaultActiveKey="link-1">
                                <Nav.Item> <Nav.Link href="/home" eventKey="link-1">Home</Nav.Link> </Nav.Item>
                                <Nav.Item><Nav.Link as={Link} to="/drapp/patient" eventKey="link-2">Patient</Nav.Link></Nav.Item>
                                <Nav.Item><Nav.Link as={Link} to="/invoice" eventKey="link-3">Invoice</Nav.Link></Nav.Item>
                                <Nav.Item><Nav.Link as={Link} to="/prescription" eventKey="link-4">Prescription</Nav.Link></Nav.Item>
                                <Nav.Item><Nav.Link as={Link} to="/medicine" eventKey="link-5">Medicine</Nav.Link></Nav.Item>
                                <Nav.Item><Nav.Link as={Link} to="/vacation" eventKey="link-6">Vacation</Nav.Link></Nav.Item>
                                <Nav.Item><Nav.Link as={Link} to="/login" as={Link} to="/login" eventKey="link-2">Logout</Nav.Link></Nav.Item>
                            </Nav>
                        </Col>
                    </Col>
                </Row>
             </Container>   
             
        </div>
    )
}