import React from 'react'
import { Link } from "react-router-dom";
import { connect } from 'react-redux'
import { loading } from '../../action/ui'
import { Navbar, Nav, Form, FormControl, Button } from 'react-bootstrap'
import Patient from '../patient'
import SecureRoute from '../common/secure-route'
import Medicine from '../medicine'



const App = (props) => {

    return <>
        <Navbar bg="primary" variant="dark">
            <Navbar.Brand href="#home">Dr App Admin</Navbar.Brand>
            <Nav className="mr-auto">
                <Nav.Link as={Link} to={'/drapp/patient'}>Patient</Nav.Link>
                <Nav.Link as={Link} to={'/drapp/medicine'}>Medicine</Nav.Link>
                <Nav.Link href="#invoice">Invoice</Nav.Link>
            </Nav>
            <Form inline>
                <FormControl type="text" placeholder="Search" className="mr-sm-2" />
                <Button variant="outline-light">Search</Button>
            </Form>
        </Navbar>
        <SecureRoute path={'/drapp/patient'} component={Patient} />
        <SecureRoute path={'/drapp/medicine'} component={Medicine} />
    </>
}

const mapStateToProps = state => ({
    loading: state.ui.loading
})

const mapDispatchToProps = dispatch => {
    return {
      loading : () => dispatch(loading())
    }
}


export default connect(mapStateToProps, mapDispatchToProps) (App)