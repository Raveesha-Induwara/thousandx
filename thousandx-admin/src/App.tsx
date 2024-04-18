import React from 'react';
import logo from './logo.svg';
import './App.css';
import {Route, Routes } from 'react-router-dom';
import {Admin} from "./common/Pages/Admin";
import { Login } from './common/Pages/Login/Login';
import { NotFound } from './common/Pages/NotFound/NotFound';
import {AdminPanelContextProvider} from "./common/Pages/AdminPanelContext";
import {MasterDataPage} from "./common/Pages/MasterData/MasterDataPage";
import {Empty} from "antd";

function App() {
  return (
      <Routes>
        <Route path="/" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
        <Route
            path="/admin"
            element={
              <AdminPanelContextProvider>
                <Admin />
              </AdminPanelContextProvider>
            }
        >
          <Route path="master-data/:id" element={<MasterDataPage />} />
          <Route path="*" element={<Empty />} />
          <Route index element={<Empty />} />
        </Route>
      </Routes>
  );
}

export default App;
