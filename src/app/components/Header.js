"use client";
import { getDataFromToken } from "@/helper/getDataFromToken";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FetchUserDataApi } from "../services/userServices";
import { logout, setUser } from "../store/userSlice";
import { useRouter } from "next/navigation";
import { LogOutHandle } from "../services/logOut";
import BufferLoading from "./Loading/BufferLoading";

const Header = () => {
  const dispatch = useDispatch();
  const route = useRouter();
  const email = useSelector((state) => state.user.email);
  const [isLoading, setisLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const tokenData = getDataFromToken();
      // console.log("token", tokenData);

      if (tokenData && tokenData.email) {
        try {
          const data = await FetchUserDataApi(tokenData.email);
          if (tokenData.email) {
            dispatch(
              setUser({
                email: data.data.email,
                token: data.data.verifyToken,
                gitLinked: data.data.gitLinked,
                username: data.data.username,
                TokenExpiry: data.data.verifyTokenExpiry,
              })
            );
          }
        } catch (error) {
          console.error("Error fetching user data", error);
        }
      } else {
        console.error("No valid email found in token data", tokenData);
      }
    };

    fetchData();
  }, [dispatch]);

  const handleLogout = async () => {
    setisLoading(true);
    try {
      const response = await LogOutHandle({ email });
      if (response.success === true) {
        dispatch(logout());
        route.push("/login");
      } else {
        alert("Logout UnSuccessfull");
      }
    } catch (error) {
      console.error("Error while logout " + error);
    } finally {
      setisLoading(false);
    }
  };
  return (
    <>
      <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 border-b border-white/10 dark:from-gray-900 dark:to-gray-900 dark:border-gray-700">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto px-4 py-3">
          {/* Branding */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span className="self-center text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500">
              CodeFolio
            </span>
          </div>
          {/* Logout Button */}
          {isLoading ? (
            <BufferLoading />
          ) : (
            <>
              <button
                onClick={handleLogout}
                className="group flex items-center justify-start w-11 h-11 bg-red-600 rounded-full cursor-pointer relative overflow-hidden transition-all duration-200 shadow-lg hover:w-32 hover:rounded-full active:translate-x-1 active:translate-y-1"
              >
                <div className="flex items-center justify-center w-full transition-all duration-300 group-hover:justify-start group-hover:px-4">
                  <svg className="w-4 h-4" viewBox="0 0 512 512" fill="white">
                    <path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"></path>
                  </svg>
                </div>
                <div className="absolute right-5 transform translate-x-full opacity-0 text-white text-lg font-semibold transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                  Logout
                </div>
              </button>
            </>
          )}
        </div>
      </nav>
    </>
  );
};

export default Header;
