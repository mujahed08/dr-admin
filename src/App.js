import React, { Suspense } from 'react'
import { Provider } from 'react-redux'
import { Router, Route, Switch } from 'react-router-dom'
import store, { history } from './store'
import Login from './component/login'
import Home from './component/home'
import Root from './component/common/root';
import Loader from './component/common/loader';
import SecureRoute from './component/common/secure-route'
import DrApp from './component/dr-app'
import patient from './component/patient'

export default () => {
  return (
    <Provider store={store}>
      <Router history={history}>
        <Suspense>
          <Switch>
            <Route exact path={'/'}  component={Root} />
            <Route exact path={'/login'} component={Login} />
            <SecureRoute path={'/home'} component={Home} />
            <SecureRoute path={'/drapp'} component={DrApp} />
            <SecureRoute path={'/patient'} component={patient} />
          </Switch>
        </Suspense>
      </Router>
      <Loader />
    </Provider>
  );
}
