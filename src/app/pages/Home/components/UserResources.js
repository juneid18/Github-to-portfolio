import { FaGithub, FaCode, FaUserFriends, FaBox, FaStar, FaLanguage } from "react-icons/fa";
import {
  RiUser3Fill,
  RiShutDownLine,
  RiGlobalLine,
  RiCloseFill,
} from "react-icons/ri";
import { useEffect, useState } from "react";
import { FetchGithubDataApi } from "@/app/services/gitServices";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import BufferLoading from "../../../components/Loading/BufferLoading";
import DeleteModal from "@/app/components/ui/DeleteModal";
import { ToggleDeactive } from "@/app/services/toggleDeactive";
import Alert from "@/app/components/ui/alert";
import DotLoading from "@/app/components/Loading/DotLoading";
import Link from "next/link";
import Image from "next/image";
import TemplateJson from "../../../template/templates.json";
import { ChangeTemplate } from "@/app/services/changeTemplate";

const UserResources = () => {
  const route = useRouter();
  const [activeTab, setActiveTab] = useState("repos");
  const [gitData, setGitData] = useState(null);
  const [DeleteModale, setDeleteModale] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [Message, setMessage] = useState();
  const [isLoading, setisLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [error, setError] = useState("");
  const username = useSelector((state) => state.user.username);
  const email = useSelector((state) => state.user.email);

  useEffect(() => {
    const fetchGitData = async () => {
      try {
        const response = await FetchGithubDataApi({ username });
        setGitData(response?.data);
        setSelectedTemplate(response?.data?.template)
        setError(""); // Clear error on success
      } catch (error) {
        console.error("Error fetching data: ", error);
        setError("Failed to fetch GitHub data. Please try again.");
      }
    };
    fetchGitData();
  }, [username]);

  const languageStats = gitData?.repos?.reduce((acc, repo) => {
    if (repo.language) acc[repo.language] = (acc[repo.language] || 0) + 1;
    return acc;
  }, {});

  const totalReposWithLanguage = Object.values(languageStats || {}).reduce(
    (sum, count) => sum + count,
    0
  );

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-red-500 text-lg mb-4">{error}</p>
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded-md"
          onClick={() => {
            setError("");
            setGitData(null);
            // Retry fetching data
            (async () => {
              try {
                const response = await FetchGithubDataApi({ username });
                setGitData(response?.data);
                setSelectedTemplate(response?.data?.template)
                setError("");
              } catch (error) {
                setError("Failed to fetch GitHub data. Please try again.");
              }
            })();
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  if (!gitData) return <BufferLoading />;
  if (DeleteModale)
    return (
      <DeleteModal
        isOpen={DeleteModale}
        onClose={() => setDeleteModale(false)}
        onConfirm={() => {
          // Handle account deletion here
          console.log("Account deletion confirmed");
        }}
        currentUsername={gitData.username}
      />
    );

  const onDeactivate = async () => {
    setisLoading(true);
    try {
      const response = await ToggleDeactive({ username: gitData?.username });
      if (response) {
        console.log("res", response);

        // Update local state with the new isDeactivate value
        setGitData((prev) => ({
          ...prev,
          isDeactivate: response.isDeactivate,
        }));

        setShowAlert(true);
        setMessage(response?.message);
      }
    } catch (error) {
      console.error("Error Occupied: " + error);
    } finally {
      setisLoading(false);
    }
  };
  const handleTemplateChange = (id) => {
    setSelectedTemplate(id);
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!selectedTemplate) {
        setError("Please select a template before submitting.");
        return;
      } else {
        const responce = await ChangeTemplate({email, selectedTemplate});
        if(responce.success === true){
          alert("template change successfully")
        }else{
          alert("error")
        }
      }
    } catch (error) {
      console.error("error ocupied " + error);
      
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {showAlert && (
        <Alert
          message={Message}
          type="success"
          duration={4000}
          onClose={() => setShowAlert(false)}
        />
      )}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Profile Section */}
        <div className="bg-white h-fit sticky rounded-2xl p-8 shadow-lg border border-gray-200">
          <div className="flex flex-col items-center">
            <Image
              width={100}
              height={100}
              src={gitData.userData.avatar_url}
              className="w-32 h-32 rounded-full border-4 border-white shadow-xl mb-6"
              alt="Profile"
            />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {gitData.userData.name}
            </h2>
            <p className="text-gray-600 text-center mb-6">
              {gitData.userData.bio || "Full-stack developer"}
            </p>

            <div className="flex gap-4 w-full mb-8">
              <Link href={`/portfolio/${gitData.username}`}>
                <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-all duration-300 shadow-sm cursor-pointer">
                  <RiGlobalLine className="text-lg" />
                  Visit Profile
                </button>
              </Link>

              {isLoading ? (
                <div className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 shadow-sm cursor-wait">
                  <DotLoading />
                </div>
              ) : (
                <>
                  <button
                    onClick={onDeactivate}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 shadow-sm cursor-pointer text-white ${
                      gitData.isDeactivate
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    <RiShutDownLine className="text-lg" />
                    {gitData.isDeactivate ? "Activate" : "Deactivate"}
                  </button>
                </>
              )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 w-full mb-8">
              <div className="bg-gray-50 p-4 rounded-xl text-center border border-gray-200">
                <FaUserFriends className="text-3xl text-blue-600 mx-auto mb-2" />
                <div className="text-gray-900 font-bold text-xl">
                  {gitData.userData.followers}
                </div>
                <div className="text-gray-500 text-sm">Followers</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl text-center border border-gray-200">
                <RiUser3Fill className="text-3xl text-purple-600 mx-auto mb-2" />
                <div className="text-gray-900 font-bold text-xl">
                  {gitData.userData.following}
                </div>
                <div className="text-gray-500 text-sm">Following</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl text-center border border-gray-200">
                <FaBox className="text-3xl text-pink-600 mx-auto mb-2" />
                <div className="text-gray-900 font-bold text-xl">
                  {gitData.userData.public_repos}
                </div>
                <div className="text-gray-500 text-sm">Projects</div>
              </div>
            </div>

            {/* Languages */}
            <div className="w-full">
              <h3 className="text-gray-900 font-semibold mb-4">
                Top Languages
              </h3>
              <div className="space-y-2">
                {Object.entries(languageStats || {}).map(([lang, count]) => (
                  <div
                    key={lang}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200"
                  >
                    <span className="text-gray-900">{lang}</span>
                    <span className="text-gray-600 text-sm">
                      {((count / totalReposWithLanguage) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex w-full mt-8">
            <button
              onClick={() => setDeleteModale(true)}
              className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all duration-300 shadow-sm cursor-pointer"
            >
              <RiCloseFill className="text-lg" />
              Delete Account
            </button>
          </div>
        </div>

        {/* Right Content Section */}
        <div className="lg:col-span-2 space-y-8">
          {/* Tabs */}
          <div className="flex gap-4 bg-white rounded-xl p-2 border border-gray-200 shadow-sm">
            <button
              className={`flex-1 py-3 rounded-lg transition-colors cursor-pointer ${
                activeTab === "repos"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab("repos")}
            >
              Repositories
            </button>
            <button
              className={`flex-1 py-3 rounded-lg transition-colors cursor-pointer ${
                activeTab === "languages"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab("languages")}
            >
              Languages
            </button>

            <button
              className={`flex-1 py-3 rounded-lg transition-colors cursor-pointer ${
                activeTab === "template"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab("template")}
            >
              Choose template
            </button>
          </div>

          {/* Repos List */}
          {activeTab === "repos" && (
            <div className="space-y-4">
              {gitData.repos.map((repo) => (
                <div
                  key={repo.id}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-200 transition-all duration-300 shadow-sm"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-gray-900 font-semibold text-lg flex items-center gap-2">
                        <FaGithub className="text-gray-600" />
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-blue-600 transition-colors"
                        >
                          {repo.name}
                        </a>
                      </h3>
                      {repo.description && (
                        <p className="text-gray-600 text-sm mt-1">
                          {repo.description}
                        </p>
                      )}
                    </div>
                    <div className="text-yellow-600 flex items-center gap-1">
                      <FaStar />
                      {repo.stargazers_count}
                    </div>
                  </div>
                  {repo.language && (
                    <div className="mt-4 flex items-center gap-2">
                      <FaCode className="text-sm text-gray-600" />
                      <span className="text-gray-600 text-sm">
                        {repo.language}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Languages Detail */}
          {activeTab === "languages" && (
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-gray-900 text-xl font-semibold mb-6">
                Language Breakdown
              </h3>
              <div className="space-y-4">
                {Object.entries(languageStats || {}).map(([lang, count]) => (
                  <div key={lang} className="space-y-2">
                    <div className="flex justify-between text-gray-600 text-sm">
                      <span>{lang}</span>
                      <span>
                        {((count / totalReposWithLanguage) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{
                          width: `${(
                            (count / totalReposWithLanguage) *
                            100
                          ).toFixed(1)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Choose template */}
          {activeTab === "template" && (
            <form onSubmit={handleSubmit}>
            <h3 className="text-gray-900 text-xl font-semibold mb-6">
              Choose Template
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {TemplateJson.map((template) => (
                <div
                  key={template.id}
                  onClick={() => handleTemplateChange(template.id)}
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

            {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}

            <div className="mt-4">
              <button
                type="submit"
                disabled={!selectedTemplate}
                className={`px-4 py-2 rounded-md transition-colors ${
                  !selectedTemplate
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                Change
              </button>
            </div>
          </form>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default UserResources;
