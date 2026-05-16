import React from "react";
import LandingPage from "../components/LandingPage";
import ArticlesCard from "../components/ArticlesCard";

const Articles = () => {
  return (
    <div className="overflow-hidden">

      <LandingPage
        title="Articles"
        description="A place to read, write, and deepen your understanding"
      />

      <ArticlesCard />

    </div>
  );
};

export default Articles;