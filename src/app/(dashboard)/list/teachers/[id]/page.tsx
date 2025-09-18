import React from "react";

const SingleTeacherpage = () => {
  return (
    <div className="flex-1 p-4 flex gap-4 flex-col xl:flex-row">
      {/* LEFT */}
      <div className="w-full xl:w-2/3">
        {/* top */}
        <div className="flex flex-col gap-4 lg:flex-row">
          {/* USER INFO CARD */}
          <div className="bg-lamaSky py-5 px-4 rounded-md flex-1 flex gap-4"></div>
          {/* SMALL CARDS */}
          <div className="flex-1"></div>
        </div>
        {/* BOTTOM CARD */}
        <div>Schdule</div>
      </div>
      {/* RIGHT */}
      <div className="w-full xl:w-1/3">r</div>
    </div>
  );
};

export default SingleTeacherpage;
