import { DeleteGithubDataApi } from "@/app/services/deleteAccount";
import { useState, useEffect } from "react";
import DotLoading from "../Loading/DotLoading";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

const DeleteAccountModal = ({
  isOpen,
  onClose,
  onConfirm,
  currentUsername,
}) => {
  const route = useRouter();
  const [typedusername, setTypedUsername] = useState("");
  const [step, setStep] = useState(1);
  const [countdown, setCountdown] = useState(5);
  const [isLoading, setisLoading] = useState(false)
  const username = useSelector((state) => state.user.username);

  useEffect(() => {
    if (step === 2) {
      const timer = setInterval(() => {
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step]);

  const handleConfirm = async () => {
    setisLoading(true);
    try {
      if (step === 1) {
        setStep(2);
        setCountdown(5);
      } else {
        const res = await DeleteGithubDataApi({ username });
        if(res){
          onConfirm();
          onClose();
          window.location.reload();
        }
      }
    } catch (error) {
      console.error("Error deleting GitHub data:", error);
    }finally{
      setisLoading(false);
    }
  };  

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full relative border border-gray-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 hover:bg-gray-100 rounded-md transition-colors"
          aria-label="Close"
        >
          <svg className="w-6 h-6 text-gray-600" viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 text-red-600">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 9V12M12 15H12.01M5 7.8L5 16.2C5 17.8802 5 18.7202 5.32698 19.362C5.6146 19.9265 6.07354 20.3854 6.63803 20.673C7.27976 21 8.11984 21 9.8 21H14.2C15.8802 21 16.7202 21 17.362 20.673C17.9265 20.3854 18.3854 19.9265 18.673 19.362C19 18.7202 19 17.8802 19 16.2V7.8C19 6.11984 19 5.27976 18.673 4.63803C18.3854 4.07354 17.9265 3.6146 17.362 3.32698C16.7202 3 15.8802 3 14.2 3H9.8C8.11984 3 7.27976 3 6.63803 3.32698C6.07354 3.6146 5.6146 4.07354 5.32698 4.63803C5 5.27976 5 6.11984 5 7.8Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {step === 1 ? "Delete Account" : "Final Warning"}
              </h3>
              <p className="text-gray-600 mt-1 text-sm">
                {step === 1
                  ? "This will permanently remove your account and all associated data."
                  : `Account deletion is irreversible. Confirm in ${countdown}s`}
              </p>
            </div>
          </div>

          {/* Step 1 Content */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Type <span className="font-semibold">{currentUsername}</span> to
                confirm:
              </p>
              <input
                type="text"
                value={typedusername}
                onChange={(e) => setTypedUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                autoFocus
              />
            </div>
          )}

          {/* Step 2 Content */}
          {step === 2 && (
            <div className="bg-red-50 p-4 rounded-md border border-red-200">
              <p className="text-red-700 text-sm font-medium">
                This will delete:
              </p>
              <ul className="mt-2 space-y-2 text-red-700 text-sm">
                <li className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                  </svg>
                  All personal information
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                  </svg>
                  Saved preferences and settings
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                  </svg>
                  Account access history
                </li>
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row-reverse sm:justify-between">
          {isLoading ? (
            <div title="deleting ..." className="bg-white flex justify-center items-center px-6 rounded-md cursor-progress">
            <DotLoading />
            </div>
          ) : (
            <>
              <button
              onClick={handleConfirm}
              disabled={
                (step === 1 && typedusername !== currentUsername) ||
                (step === 2 && countdown > 0)
              }
              className={`px-5 py-2 rounded-md font-medium transition-colors
                ${
                  step === 1
                    ? typedusername === currentUsername
                      ? "bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : countdown === 0
                    ? "bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
            >
              {step === 1
                ? "Continue to Delete"
                : `Confirm Deletion ${countdown > 0 ? `(${countdown})` : ""}`}
            </button>
            </>
          )}
            

            <button
              onClick={step === 1 ? onClose : () => setStep(1)}
              className="px-5 py-2 rounded-md font-medium text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer border border-gray-300"
            >
              {step === 1 ? "Cancel" : "Go Back"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccountModal;
