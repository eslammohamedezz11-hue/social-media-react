import React from "react";
import { Link, Outlet } from "react-router-dom";
import AuthStatic from "../Components/AuthStatic";
export default function AuthLayouts() {
  return (
    <>
      <section className="bg-slate-100 p-5 h-screen">
        <div className="container mx-auto">
          <div className="flex justify-between flex-wrap items-center">
            <div className="md:w-6/12 p-3 w-full">
              <AuthStatic />
            </div>
            <div className="md:w-5/12 w-full">
              <div className="bg-white p-3 rounded-2xl">
                <div className="bg-slate-100 flex p-1 justify-between items-center rounded-xl">
                  <Link
                    to="/login"
                    className="font-extrabold w-1/2 px-4 block text-center py-1 bg-white rounded text-slate-500"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="font-extrabold w-1/2 block text-center px-4 text-slate-500"
                  >
                    Regisetr
                  </Link>
                </div>
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
