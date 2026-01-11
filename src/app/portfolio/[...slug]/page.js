"use client";
import React, { useEffect, useState } from "react";
import Minimalist from "../../template/Minimalist";
import Creative from "../../template/Creative";
import Modern from "../../template/Modern";
import DefaultTemplate from "../../template/DefaultTemplate";
import BufferLoading from "../../components/Loading/BufferLoading";
import { FetchGithubDataApi } from "@/app/services/gitServices";
import DeactivatedTemplate from "@/app/template/DeactivatedTemplate";

const Page = ({ params }) => {
  const resolvedParams = React.use(params);
  const username = resolvedParams.slug?.join("/");
  const [GitData, setGitData] = useState();
  const [Template, setTemplate] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchGithubData = async () => {
      setIsLoading(true);
      try {
        const response = await FetchGithubDataApi({ username });
        if (!response) {
          return "No response";
        }
        setGitData(response?.data || []);
        setTemplate(response?.data?.template);
      } catch (error) {
        console.error("Error occupied while fetching Github data..!" + error);
      } finally {
        setIsLoading(false);
      }
    };
    if (username) {
      fetchGithubData();
    } else {
      setIsLoading(false);
    }
  }, [username]);
  if (GitData?.isDeactivate) return <DeactivatedTemplate />
  return (
    <>
      {isLoading ? (
        <BufferLoading />
      ) : Template === "creative" ? (
        <Creative data={GitData} />
      ) : Template === "minimalist" ? (
        <Minimalist data={GitData} />
      ) : Template === "modern" ? (
        <Modern data={GitData} />
      ) : (
        <DefaultTemplate />
      )}
    </>
  );
};

export default Page;
