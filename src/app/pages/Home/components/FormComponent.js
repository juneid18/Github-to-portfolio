"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ProgressLoading from "@/app/components/Loading/ProgressLoading";
import HandleGithubData from "@/app/utils/HandleGithubData";
import templates from "../../../template/templates.json";
import { useDispatch } from "react-redux";
import { setGitLinked, setUsername } from "@/app/store/userSlice";

export default function Form() {
  // State management
  const [githubUsername, setGithubUsername] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [IsLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    if (!githubUsername.trim() || !selectedTemplate) {
      alert("Please enter your GitHub username and select a template.");
      setIsLoading(false);
      return;
    }
    setIsSubmitting(true);
    try {
      await HandleGithubData({
        username: githubUsername, // Use GitHub username for fetching data
        template: selectedTemplate,
      });
      // Update Redux state
      dispatch(setGitLinked(true));
      dispatch(setUsername(githubUsername));
      setIsLoading(false);
      // Redirect to the Home page to show UserResources
      router.push("/");
    } catch (error) {
      if (error?.response?.status === 404 || error?.message?.includes("not found")) {
        alert("GitHub username not found. Please check and try again.");
      } else {
        alert("An error occurred. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {IsLoading && <ProgressLoading />}
      <div className="max-w-4xl w-full">
        {/* Title and Instructions */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Create Your Portfolio 🚀
        </h1>
        <p className="text-lg text-gray-600 text-center mb-6">
          Enter your GitHub username and select a template to generate your portfolio.
        </p>

        {/* Form Container */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* GitHub Username Input */}
            <div>
              <label
                htmlFor="githubUsername"
                className="block text-gray-700 font-medium mb-1"
              >
                GitHub Username 🧑‍💻
              </label>
              <input
                type="text"
                id="githubUsername"
                value={githubUsername}
                onChange={(e) => setGithubUsername(e.target.value)}
                placeholder="e.g., johndoe"
                className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            {/* Template Selection */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Select a Template 🎨
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`relative h-48 cursor-pointer rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow ${
                      selectedTemplate === template.id
                        ? "ring-4 ring-blue-500"
                        : ""
                    }`}
                  >
                    <Image
                      src={template.image}
                      alt={template.name}
                      width={300}
                      height={192}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 text-center">
                      {template.name}
                    </div>
                    {selectedTemplate === template.id && (
                      <svg
                        className="absolute top-2 right-2 w-6 h-6 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!githubUsername.trim() || !selectedTemplate || isSubmitting}
              className={`w-full py-2 px-4 rounded-md text-white font-semibold transition-colors ${
                isSubmitting || !githubUsername.trim() || !selectedTemplate
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
            >
              {isSubmitting ? "Generating..." : "Generate Portfolio"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
