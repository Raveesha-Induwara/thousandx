import React, { FC } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LoginForm } from "./LoginForm";
import { Helmet } from "react-helmet-async";

export const Login: FC = () => {
  const navigate = useNavigate();
  return (
    <>
      <Helmet>
        <title>Share Admin - Login</title>
      </Helmet>
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="flex flex-col justify-center flex-1  px-6 py-12 lg:px-8 content-center md:min-w-[448px]">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <div className="w-1/2 mx-auto">
              <Link to={"/"}>
                <img
                  src={require("../../../assets/images/logo.png")}
                  alt="logo"
                  width={150}
                  height={"auto"}
                />
              </Link>
            </div>
            <p className="text-2xl font-bold leading-9 tracking-tight text-left text-gray-900 mt-14">
              Log In.
            </p>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <LoginForm
              onLoginSuccess={() => {
                navigate("/admin/platform-matrics");
              }}
            />
          </div>
        </div>
        <div className="mt-5 mb-10 flex items-center">
          <Link to="/terms" className="text-gray font-medium text-base">
            Terms and Conditions of Use.
          </Link>
          <Link
            to="/privacy-policy"
            className="text-gray font-medium text-base ml-8 "
          >
            Privacy Policy.
          </Link>
        </div>
      </div>
    </>
  );
};
