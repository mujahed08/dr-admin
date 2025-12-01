import React from 'react'
import { connect } from 'react-redux'
import { loading } from '../../action/ui'


const App = (props) => {

    return <>
        <h1>Medicine</h1>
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