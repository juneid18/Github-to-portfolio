"use client";
import axios from "axios";
import Link from "next/link";
import React, { useState } from "react";
import Alert from "../components/ui/alert";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();

  const [UserData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [showAlert, setShowAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [IsLoading, setIsLoading] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setUserData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post("/api/users/register", UserData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 201) {
        console.log("Registration successful:", response.data);
        setShowAlert(true);
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      }
    } catch (error) {
      setShowErrorAlert(true);
      let errorMessage = "Registration failed";

      if (error.response) {
        // Server responded with error
        errorMessage = error.response.data.error || errorMessage;
        console.error("Server error:", error.response.data);
      } else if (error.request) {
        // No response received
        console.error("No response:", error.request);
        errorMessage = "Server connection failed";
      } else {
        // Request setup error
        console.error("Request error:", error.message);
      }

      // Set error state for UI display
      setErrorMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-50">
      {showAlert && (
        <Alert
          message="Registration Successfully"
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
          onClose={() => setShowAlert(false)}
        />
      )}
      <div className="bg-white rounded-lg shadow-sm p-8 w-96 border border-gray-200">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Hello 👋
          </h2>
          <p className="text-gray-500 text-sm">
            Create a new account here my friend
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              id="name"
              name="name"
              type="text"
              value={UserData.name}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              value={UserData.email}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="Email address"
              onChange={handleChange}
              required
            />
          </div>

          <div className="relative">
            <input
              id="password"
              name="password"
              type="password"
              value={UserData.password}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-gray-600">
              <input
                type="checkbox"
                className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-2">Remember me</span>
            </label>
            <a href="#" className="text-blue-600 hover:text-blue-800">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={IsLoading}
            className={`w-full bg-blue-600 text-white py-3 rounded-lg transition-colors font-medium ${
              IsLoading ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-700 cursor-pointer"
            }`}
          >
            {IsLoading ? "Registering..." : "Create Account"}
          </button>

          <div className="text-center text-sm text-gray-600 mt-6">
            Don&apos;t have an account?{" "}
            <Link
              href="login"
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
