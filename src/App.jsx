import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../src/component/redux/store'
import AuthRoute from './route/authRoute';
import StudentRoute from './route/studentRoute';
import AdminRoute from './route/adminRoute';

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <AuthRoute />
        <StudentRoute/>
        <AdminRoute/>
      </Router>
    </Provider>
  );
};

export default App;