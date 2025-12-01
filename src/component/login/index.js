import React from 'react'
import { connect } from 'react-redux'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import { Formik } from 'formik'
import * as yup from 'yup'
import { loading } from '../../action/ui'
import { loginUser } from '../../action/login'

const schema = yup.object({
    username: yup.string().required('Please enter username'),
    password: yup.string().required('Please enter password')
});

const LoginForm = (props) => {

    const { loginUser } = props 

    const handleOnSubmit = (values, actions) => {

        console.log(values)
        loginUser(values)
        actions.setSubmitting(false)
    }

    const handleOnChangeName = (values, actions) => {
        console.log(values)
        console.log(actions)
    }

    return (        
        <Container>            
            <Row className="justify-content-md-center">
                <Col md="6" className="mt-5">
                    <Col className="p-2">
                        <h4 className="text-center">Login</h4>
                        <Formik validationSchema={schema} initialValues={{ username: "mujahed8", password: "password" }}
                            onSubmit={(values, actions) => handleOnSubmit(values, actions)} >
                            {({handleSubmit, handleChange, handleBlur, values, errors, touched
                            }) => (
                                <Form noValidate onSubmit={handleSubmit} >
                                    <Form.Group controlId="formUsernameEmail">
                                        <Form.Label>Username</Form.Label>
                                        <Form.Control type="text" name="username" value={values.username} onChange={handleChange} onBlur={handleBlur} isInvalid={touched.username && errors.username } placeholder="Enter username" />
                                        <Form.Control.Feedback type="invalid">
                                            {errors.username}
                                        </Form.Control.Feedback>
                                        <Form.Text className="text-muted">
                                            Please enter username here
                                        </Form.Text>
                                    </Form.Group>

                                    <Form.Group controlId="formBasicPassword">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control type="password" name="password" value={values.password} onChange={handleChange} onBlur={handleBlur} isInvalid={ touched.password && errors.password} placeholder="Enter password" />
                                        <Form.Control.Feedback type="invalid">
                                            Please enter password.
                                        </Form.Control.Feedback>
                                        <Form.Text className="text-muted">
                                            Please enter password here}
                                        </Form.Text>
                                    </Form.Group>
                                    <Form.Group controlId="formBasicCheckbox">
                                        <Form.Check type="checkbox" label="Check me out" />
                                    </Form.Group>
                                    <Button variant="primary" type="submit">
                                        Submit
                                    </Button>
                                </Form>
                            )}
                        </Formik>
                    </Col>
                </Col>
            </Row>
        </Container>
    )
}

 
const mapDispatchToProps = dispatch => {
    return {
      loading : () => dispatch(loading()),
      loginUser : (payload) => dispatch(loginUser(payload))
    }
}
  
const Login = connect(null, mapDispatchToProps)(LoginForm)
  
export default Login