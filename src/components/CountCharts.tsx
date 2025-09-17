"use client";
import React from "react";
import Image from "next/image";

import {
  RadialBarChart,
  RadialBar,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Total",
    count: 106,
    fill: "white",
  },
  {
    name: "Girl`s",
    count: 53,
    fill: "#FAE27C",
  },
  {
    name: "Boy`s",
    count: 53,
    fill: "#C3EBFA",
  },
];

const style = {
  top: "50%",
  right: 0,
  transform: "translate(0, -50%)",
  lineHeight: "24px",
};

const CountCharts = () => {
  return (
    <div className="bg-white rounded-xl w-full h-full p-4">
      {/* TITLE */}
      <div className="flex justify-between items-center">
        <h1 className="font-semibold text-lg">Students</h1>
        <Image src="/moreDark.png" alt="moreDark" height={20} width={20} />
      </div>
      {/* CHARTS */}
      <div className="relative w-full h-[75%] ">
        <ResponsiveContainer>
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="40%"
            outerRadius="100%"
            barSize={32}
            data={data}
          >
            <RadialBar background dataKey="count" />
          </RadialBarChart>
        </ResponsiveContainer>
        <Image
          src="/maleFemale.png"
          alt="maleFemale"
          width={50}
          height={50}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
      </div>
      {/* BOTTOM */}
      <div className="flex justify-center gap-16 ">
        <div>
          <div className="w-5 h-5 bg-lamaSky rounded-full " />
          <h1 className="font-bold">1,2004</h1>
          <h2 className="text-xs text-gray-300">Boy`s (55%)</h2>
        </div>
        <div>
          <div className="w-5 h-5 bg-lamaYellow rounded-full " />
          <h1 className="font-bold">1,2004</h1>
          <h2 className="text-xs text-gray-300">Girl`s (45%)</h2>
        </div>
      </div>
    </div>
  );
};

export default CountCharts;
