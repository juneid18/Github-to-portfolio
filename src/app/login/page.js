"use client";
import axios from "axios";
import Link from "next/link";
import React, { useState } from "react";
import VerifyForm from "./components/VerifyForm";
import Alert from "../components/ui/alert";

const Page = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.post("/api/users/login", { email });
      console.log("res", response);

      if (response.data.success) {
        console.log("OTP Sent Successfully");
        setShowAlert(true);
        setShow(true); // Show OTP verification form
      } else {
        console.error("Failed to send OTP");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setShowErrorAlert(true);
      let message = "Authentication failed due to invalid credentials.";

      if (error.response) {
        message = error.response.data.error || ErrorMessage;
      } else if (error.request) {
        message = "Server connection failed";
      } else {
        message = error.message;
      }
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-50">
      {show && <VerifyForm data={{ email }} />}
      {showAlert && (
        <Alert
          message="OTP Sent Successfully"
          type="success"
          duration={4000}
          onClose={() => setShowAlert(false)}
        />
      )}
      {showErrorAlert && (
        <Alert
          message={ErrorMessage}
          type="error"
          duration={4000}
          onClose={() => setShowErrorAlert(false)}
        />
      )}
      <div className="bg-white rounded-lg shadow-sm p-8 w-96 border border-gray-200">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Hey 👋</h2>
          <p className="text-gray-500 text-sm">Login to move forward</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
          >
            {isLoading ? "Sending OTP..." : "Get OTP"}
          </button>

          <div className="text-center text-sm text-gray-600 mt-6 cursor-pointer">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Sign up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Page;
