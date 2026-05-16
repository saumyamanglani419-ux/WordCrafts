import React from "react";
import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";

const ChangelogSection = () => {
  return (
    <div className="px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-16 sm:py-24 lg:py-30 flex flex-col gap-4">

      <Heading>
        V.1
      </Heading>

      <Paragraph>
        Initial Webflow Template Release
      </Paragraph>

    </div>
  );
};

export default ChangelogSection;