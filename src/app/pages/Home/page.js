"use client"
import Header from "@/app/components/Header";
import React, { useEffect, useState } from "react";
import FormComponent from "./components/FormComponent";
import { useSelector } from "react-redux";
import UserResources from "./components/UserResources";
import BufferLoading from "../../components/Loading/BufferLoading";

const Page = () => {
  const [isGitLinked, setIsGitLinked] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Add loading state
  const userData = useSelector((state) => state?.user);

  useEffect(() => {
    if (userData) {
      setIsGitLinked(userData?.gitLinked || null);
    }
    console.log("isGitLinked", userData);
  }, [userData]);
setTimeout(() => {
  setIsLoading(false);
}, 1000);
  return (
    <>          
    <Header />
      {isLoading ? (
        <BufferLoading />
      ) : (
        <>
          {!isGitLinked ? <FormComponent /> : <UserResources />}
        </>
      )}
    </>
  );
};

export default Page;
