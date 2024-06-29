import React from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import { Admin } from "./common/Pages/Admin";
import { Login } from "./common/Pages/Login/Login";
import { NotFound } from "./common/Pages/NotFound/NotFound";
import { AdminPanelContextProvider } from "./common/Pages/AdminPanelContext";
import { MasterDataPage } from "./common/Pages/MasterData/MasterDataPage";
import { Empty } from "antd";
import { Dashboard } from "./common/Pages/Dashboard/Dashboard";
import { Users } from "./common/Pages/Users/Users";
import { AdminUsers } from "./common/Pages/Users/AdminUsers";
import { Bookings } from "./common/Pages/Bookings/Bookings";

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
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/admin-users" element={<AdminUsers />} />
        <Route path="/admin/bookings" element={<Bookings />} />
        <Route path="*" element={<Empty />} />
        <Route index element={<Empty />} />
      </Route>
    </Routes>
  );
}

export default App;
