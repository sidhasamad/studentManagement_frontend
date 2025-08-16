import React from "react";
import RegisterPage from "../pages/auth/registerPage";
import LoginPage from "../pages/auth/loginPage";
import { Provider } from "react-redux";
import { store } from "../component/redux/store";
import {  Route, Routes } from "react-router-dom";

const AuthRoute = () => {
  return (
    <Provider store={store}>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Provider>
  );
};

export default AuthRoute;
