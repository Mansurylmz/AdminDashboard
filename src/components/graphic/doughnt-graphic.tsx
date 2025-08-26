"use client"
import React from 'react'
import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";
import { ChartData } from '@/types';

type Props = {
    data: ChartData;
  };

const DoughntGraphic = ({ data }: Props) => {
    
  return (
    <div className="w-full h-full flex justify-center items-center">
      <Doughnut
        data={data}
        className="!w-full !h-full max-w-[400px] max-h-[400px]"
      />
    </div>
  );
}

export default DoughntGraphic