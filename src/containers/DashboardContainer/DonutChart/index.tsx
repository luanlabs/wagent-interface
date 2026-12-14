'use client';

import dynamic from 'next/dynamic';

import CCard from '@/components/CCard';
import CTokenLabel from '@/components/CTokenLabel';

import CChartSummery from '@/components/CChartSummery';

import { DonutChartDataType } from '@/models';

const CDonutChart = dynamic(() => import('@/components/Charts/CDonutChart'), { ssr: false });

const DonutChartContainer = ({ data }: { data: DonutChartDataType[] }) => {
  return (
    <CCard
      label="Revenue Distribution"
      className="flex !w-full h-[286px] flex-col px-4 pt-6 pb-2"
      borderColor="#E4E7EC"
    >
      {data.length === 0 ? (
        <p className="flex flex-1 items-center justify-center text-sm text-smokyBlue">
          No revenue data yet
        </p>
      ) : (
        <div className="flex justify-between h-full">
          <div className="flex justify-center items-center">
            <CDonutChart data={data} />
          </div>

          <div className="flex justify-center space-x-4 mobile:space-x-2 lg:space-x-2 items-center mb-3">
            <div className="space-y-3">
              {data.map(({ name }) => (
                <CTokenLabel key={name} symbol={name} rounded />
              ))}
            </div>

            <div className="flex flex-col space-y-5 text-[14px]">
              {data.map(({ name, value }) => (
                <CChartSummery
                  key={name}
                  text={`${value}%`}
                  className="w-8 font-medium"
                  transparent
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </CCard>
  );
};

export default DonutChartContainer;
