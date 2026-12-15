'use client';

import TestPayment from './TestPayment';
import CCard from '@/components/CCard';
import { UserDataProps } from '@/models';
import CPageCard from '@/components/CPageCard';
import CBarChart from '@/components/Charts/CBarChart';
import ChartTimeStamps from '@/containers/ChartTimeStamps';
import HistoryItem from '@/containers/HistoryContainer/HistoryItem';
import RevenueChart from '@/containers/DashboardContainer/RevenueChart';
import DonutChartContainer from '@/containers/DashboardContainer/DonutChart';
import { HistoryListHeader } from '@/containers/HistoryContainer/ListHeader';

const DashboardContainer = ({ user, txs }: UserDataProps): React.JSX.Element => {
  return (
    <CPageCard title="Dashboard" className="overflow-y-auto">
      <TestPayment apiKey={user.apiKey} tokens={user.tokens} />
      <div className="flex mb-[15px] space-x-4 w-full mobile:flex-col mobile:space-x-0 mobile:space-y-2">
        <RevenueChart title="Total Revenue" />
        <RevenueChart title="Monthly Revenue" />
        <RevenueChart title="Monthly Growth" />
      </div>
      <div
        className="flex space-x-4 h-[286px] w-full mobile:h-auto justify-between
        mobile:justify-center mobile:flex-col mobile:space-x-0 mobile:space-y-3 overflow-hidden"
      >
        <div className="h-full xxl:w-[30%] lg:!w-[50%] desktop:w-[55%]">
          <DonutChartContainer data={[]} />
        </div>
        <CCard
          label="Revenue Chart"
          className="relative flex h-[286px] w-full flex-col xxl:w-[65%] xl:!w-4/5 px-4 py-6 lg:w-[66%]"
          borderColor="#E4E7EC"
        >
          <div className="mt-3 sm:absolute sm:right-4 sm:top-4 sm:mt-0 sm:w-1/2">
            <ChartTimeStamps />
          </div>
          <CBarChart data={[]} />
        </CCard>
      </div>
      <div className="mt-5 overflow-hidden">
        <h1 className="text-2xl mb-2.5 font-medium">Recent Transactions</h1>

        <HistoryListHeader />

        <div className="space-y-2 pb-3 mobile:space-y-1.5 w-full">
          {txs.length === 0 ? (
            <p className="text-cadetBlue mt-4 bigScreen:mt-24 text-center text-lg">
              No transactions found
            </p>
          ) : (
            txs
              .slice(0, 4)
              .map((transaction) => <HistoryItem key={transaction._id} data={transaction} />)
          )}
        </div>
      </div>
    </CPageCard>
  );
};

export default DashboardContainer;
