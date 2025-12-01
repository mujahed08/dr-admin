import React from 'react'
import { connect } from 'react-redux'
import { loading, histPush } from '../../action/ui'
import { Button, Container, Row, Col, Table } from 'react-bootstrap'
import { Edit2, PlusCircle, Delete, Info } from 'react-feather';

const App = (props) => {

    const {histPush} = props

    return <>
        <div className="p-3">
            <Button onClick={(ev) => histPush('/drapp/patient-create')} variant="success"><PlusCircle size={18} /> Create</Button>{' '}
            <Button variant="primary"><Edit2 size={18} /> Edit</Button>{' '}    
            <Button variant="danger"><Delete size={18} /> Delete</Button> {' '}
            <Button variant="info"><Info size={18}/> Info</Button>{' '}
        </div>
        <Container fluid>
            <Row>
                <Col>
                <Table striped bordered hover>
                    <thead>
                        <tr>
                        <th>#</th>
                        <th><input type="checkbox" /></th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Username</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                        <td>1</td>
                        <td><input type="checkbox" /></td>
                        <td>Mark</td>
                        <td>Otto</td>
                        <td>@mdo</td>
                        </tr>
                        <tr>
                        <td>2</td>
                        <td><input type="checkbox" /></td>
                        <td>Jacob</td>
                        <td>Thornton</td>
                        <td>@fat</td>
                        </tr>
                        <tr>
                        <td>3</td>
                        <td><input type="checkbox" /></td>
                        <td colSpan="2">Larry the Bird</td>
                        <td>@twitter</td>
                        </tr>
                    </tbody>
                    </Table>
                </Col>
            </Row>
            <Row>
                <Col></Col>
            </Row>
        </Container>
  </>
}

const mapStateToProps = state => ({
    loading: state.ui.loading
})

const mapDispatchToProps = dispatch => {
    return {
      loading : () => dispatch(loading()),
      histPush : (path) => dispatch(histPush(path))
    }
}


export default connect(mapStateToProps, mapDispatchToProps) (App)