import Alert from "@/app/components/ui/alert";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, useRef } from "react";

const VerifyForm = ({ data }) => {
  const router = useRouter();
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [showAlert, setShowAlert] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState('')
  const inputsRef = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleResend = () => {
    setTimer(60);
    setCanResend(false);
    setOtp(["", "", "", ""]);
    inputsRef.current[0]?.focus();
  };

  const handleChange = (index, value) => {
    if (!/^\d$/.test(value) && value !== "") return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 4) {
      setErrorMessage("Please enter complete OTP")
      return;
    }
    try {
      if (enteredOtp) {
        const response = await axios.post("/api/users/login/verifyOtp", {
          email: data.email,
          otp: enteredOtp,
        });
        if (response.data.success) {
          console.log("Verification Successfully");
          setShowAlert(true);
          router.push("/");
        } else {
          console.error("Failed to verify OTP");
        }
      } else {
        setErrorMessage('Invalid OTP. Please try again.')
        setOtp(["", "", "", ""]);
        inputsRef.current[0]?.focus();
      }
    } catch (error) {
      console.log("Error to verify", error);
      setErrorMessage("Invalid Otp")
    } finally {
      setIsLoading(false);
      setErrorMessage('')
    }
  };

  return (
    <div className="absolute w-full h-full flex justify-center items-center bg-gray-800/50 backdrop-blur-md z-50">
      {showAlert && (
        <Alert
          message="Verification Successfully"
          type="success"
          duration={4000}
          onClose={() => setShowAlert(false)}
        />
      )}
      {/* Show error message */}
      {ErrorMessage && (
        <Alert
          message={ErrorMessage}
          type="error"
          duration={4000}
          onClose={() => setShowAlert(false)}
        />
      )}
      <form
        onSubmit={handleVerify}
        className="flex flex-col items-center justify-around w-80 bg-white rounded-xl p-6 shadow-lg"
      >
        <h2 className="text-xl font-semibold text-black">OTP Verification</h2>
        <p className="text-gray-500 text-sm mt-1 text-center">
          We&apos;ve sent a verification code to your email
        </p>

        <div className="mt-4 flex space-x-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center border-2 border-gray-300 rounded-md
                         focus:border-blue-600 outline-none text-xl font-semibold
                         transition-colors"
              aria-label={`OTP digit ${index + 1}`}
            />
          ))}
        </div>

        <button
          type="submit"
          className="mt-6 px-5 py-3 w-full rounded-lg bg-blue-600 text-white
                     hover:bg-blue-700 transition-colors font-medium cursor-pointer"
        >
          {isLoading ? "Verifying..." : "Verify"}
        </button>

        <div className="mt-4 text-sm text-gray-500">
          {canResend ? (
            <button
              type="button"
              onClick={handleResend}
              className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
            >
              Resend OTP
            </button>
          ) : (
            <span>
              Resend OTP in <span className="font-medium">{timer}s</span>
            </span>
          )}
        </div>
      </form>
    </div>
  );
};

export default VerifyForm;
