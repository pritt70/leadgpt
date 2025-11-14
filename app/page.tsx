"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function Home() {
  const [overview, setOverview] = useState<any[]>([
    { name: "People contacted", icon: "icon-people text-primary", count: "1200" },
    { name: "No of Leads generated", icon: "icon-people-currect text-[#16C059]", count: "48" },
    { name: "Sequence in progress", icon: "icon-sequence text-[#FF972E]", count: "234" },
    { name: "Lead rate", icon: "icon-lead-rate text-[#2D74FE]", count: "12%" },
    { name: "Sequence success rate", icon: "icon-lead-rate text-[#6F5DED]", count: "27%" },
  ]);

  const [leadsData] = useState([
    { month: "Apr", overallLeads: 250, delayedResponse: 30, notResponded: 10 },
    { month: "May", overallLeads: 380, delayedResponse: 15, notResponded: 5 },
    { month: "June", overallLeads: 120, delayedResponse: 20, notResponded: 10 },
    { month: "July", overallLeads: 50, delayedResponse: 15, notResponded: 5 },
    { month: "Aug", overallLeads: 50, delayedResponse: 15, notResponded: 5 },
    { month: "Sept", overallLeads: 392, delayedResponse: 164, notResponded: 42 },
  ]);

  const [progressValue] = useState(392);
  const [progressMax] = useState(1200);
  const [showProgressTooltip, setShowProgressTooltip] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const LeadsSummaryTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white border border-colour rounded-lg shadow-lg p-3">
          <p className="font-semibold mb-2">{data.month}</p>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-[#6F5DED]"></div>
            <span className="text-sm">Leads generated: {data.overallLeads}</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-[#FF972E]"></div>
            <span className="text-sm">Delayed response: {data.delayedResponse}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FF4444]"></div>
            <span className="text-sm">Not responded: {data.notResponded}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  const handleProgressMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const progressBar = e.currentTarget.querySelector('div[style*="width"]') as HTMLElement;
    if (progressBar) {
      const progressRect = progressBar.getBoundingClientRect();
      const relativeX = e.clientX - progressRect.left;
      // Constrain tooltip to be within the progress bar width
      const constrainedX = Math.max(0, Math.min(relativeX, progressRect.width));
      setTooltipPosition({
        x: constrainedX,
        y: 0
      });
    }
  };

  const progressPercentage = (progressValue / progressMax) * 100;

  // Progress over time data
  const progressData = [
    { month: "May", peopleContacted: 320, leadsGenerated: 45, peopleRejected: 120 },
    { month: "Jun", peopleContacted: 280, leadsGenerated: 52, peopleRejected: 110 },
    { month: "Jul", peopleContacted: 340, leadsGenerated: 58, peopleRejected: 135 },
    { month: "Aug", peopleContacted: 357, leadsGenerated: 64, peopleRejected: 146 },
    { month: "Sep", peopleContacted: 380, leadsGenerated: 70, peopleRejected: 150 },
  ];


  function CustomTooltip({ active, payload, label }: any) {
    if (!active || !payload || payload.length === 0) return null;
    return (
      <div className='rounded-lg shadow p-4 bg-white flex flex-col gap-4'>
        {payload.map((item: any, index: number) => (
          <div key={index}>
            <div  className="flex items-center gap-2 mt-1">
              <div className="w-[6px] h-[6px] rounded-full"style={{ background: item.color }}/>
              <p className="!text-sm text-black-500 capitalize">
                {item.name}
              </p>
            </div>
            <h3 className="font-medium text-xl">{item.value}</h3>
          </div>
        ))}
      </div>
    );
  }

  return <div className="flex flex-col gap-8 max-w-full overflow-x-hidden">
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        <button className="flex items-center gap-2 border border-colour rounded-lg py-2 px-4 max-h-[40px]">
          <i className="icon icon-filter text-black-500 !w-[16px] !h-[16px]"></i>
          <span className="text-lg text-black-500">Filters</span>
        </button>
      </div>
      <div className="flex items-center gap-4 flex-wrap">
        <button className="flex items-center gap-2 border border-colour rounded-lg py-2 px-4 max-h-[40px] whitespace-nowrap">
          <p className="text-lg text-black-500">
            <span>Date range: </span>
            <span className="font-semibold ">All</span>
          </p>
          <i className="icon icon-arrow-down text-black-500 !w-[10px] !h-[6px]"></i>
        </button>
        <button className="flex items-center gap-2 border border-colour rounded-lg py-2 px-4 max-h-[40px] whitespace-nowrap">
          <i className="icon icon-grid text-black-500 !w-[16px] !h-[16px]"></i>
          <span className="text-lg text-black-500">Edit Insights</span>
        </button>
      </div>
    </div>

    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-secondary text-xl font-semibold">Overview</h3>
      </div>

      <div className='flex items-center gap-8 overflow-x-auto overflow-y-hidden pb-2'>
            {overview.map((item:any, index:number) => {
              return (
                <div key={index} className="border border-colour rounded-xl px-8 min-h-[120px] min-w-[288px] flex-shrink-0 flex flex-col justify-center gap-4">
                    <div className='flex items-center gap-2'>
                      <i className={`icon ${item.icon}`}></i>
                      <p className='text-base text-black-500'>{item.name}</p>
                    </div>
                    <h3 className='font-semibold text-[28px]'>{item.count}</h3>
                  </div>
              )
            })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
        <div className="w-full">
          <div className="p-6 border border-colour rounded-lg flex flex-col gap-4 h-full justify-between">
            <div className='flex flex-col gap-4'>
              <div className="flex justify-between">
                <h3 className="text-secondary text-xl font-semibold">Progress over time</h3>

                <button className="flex items-center gap-2 border border-colour rounded-lg py-2 px-4 max-h-[40px]">
                  <i className="icon icon-grid text-black-500 !w-[20px] !h-[20px]"></i>
                  <span className="text-lg text-black-500">Select parameters</span>
                </button>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <button className="rounded-3xl h-[33px] flex items-center text-[#6F5DED] bg-[#6F5DED14] px-4">
                  People contacted
                </button>

                <button className="rounded-3xl h-[33px] flex items-center text-[#1EC8A5] bg-[#1EC8A514] px-4">
                  Leads generated
                </button>

                <button className="rounded-3xl h-[33px] flex items-center text-[#FF5A5F] bg-[#FF5A5F14] px-4">
                  People rejected
                </button>
              </div>
            </div>

            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData}>
                  <CartesianGrid strokeDasharray="6" stroke="var(--border-colour)" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#777" }}
                    axisLine={{ stroke: "var(--border-colour)", strokeWidth: 1 }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#777" }}
                    axisLine={{ stroke: "var(--border-colour)", strokeWidth: 1 }}
                    tickLine={false}
                  />
                  <Tooltip content={CustomTooltip}/>

                  <defs>
                    <linearGradient id="peopleContactedFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(111, 93, 237, 0.2)" />
                      <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                    </linearGradient>

                    <linearGradient id="leadsGeneratedFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(30, 200, 165, 0.2)" />
                      <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                    </linearGradient>

                    <linearGradient id="peopleRejectedFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255, 90, 95, 0.2)" />
                      <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                    </linearGradient>

                    <linearGradient id="peopleContactedGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#A89BFF" />
                      <stop offset="50%" stopColor="#6F5DED" />
                      <stop offset="100%" stopColor="#4B5CFF" />
                    </linearGradient>

                    <linearGradient id="leadsGeneratedGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#B9F4E3" />
                      <stop offset="50%" stopColor="#52C39A" />
                      <stop offset="100%" stopColor="#1EC8A5" />
                    </linearGradient>

                    <linearGradient id="peopleRejectedGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFC4C4" />
                      <stop offset="50%" stopColor="#FF8A8A" />
                      <stop offset="100%" stopColor="#FF5A5F" />
                    </linearGradient>
                  </defs>

                  <Area
                    type="monotone"
                    dataKey="peopleContacted"
                    stroke="url(#peopleContactedGradient)"
                    fill="url(#peopleContactedFill)"
                    strokeWidth={2}
                    dot={false}
                  />

                  <Area
                    type="monotone"
                    dataKey="leadsGenerated"
                    stroke="url(#leadsGeneratedGradient)"
                    fill="url(#leadsGeneratedFill)"
                    strokeWidth={2}
                    dot={false}
                  />

                  <Area
                    type="monotone"
                    dataKey="peopleRejected"
                    stroke="url(#peopleRejectedGradient)"
                    fill="url(#peopleRejectedFill)"
                    strokeWidth={2}
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="w-full">
          <div className="p-6 border border-colour rounded-lg flex flex-col gap-4 h-full">
              <h3 className="text-secondary text-xl font-semibold mb-4">Leads summary</h3>

              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={leadsData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fill: '#6C6C6C', fontSize: 14 }}
                      axisLine={{ stroke: '#d9d9d9' }}
                    />
                    <YAxis 
                      tick={{ fill: '#6C6C6C', fontSize: 14 }}
                      axisLine={{ stroke: '#d9d9d9' }}
                      domain={[0, 500]}
                      ticks={[0, 100, 200, 300, 400, 500]}
                    />
                    <Tooltip content={LeadsSummaryTooltip} />
                    <Legend 
                      wrapperStyle={{ paddingTop: '20px' }}
                      iconType="circle"
                      formatter={(value) => (
                        <span style={{ color: '#6C6C6C', fontSize: '14px' }}>{value}</span>
                      )}
                    />
                    <Bar dataKey="overallLeads" stackId="a" fill="#6F5DED" name="Overall leads" />
                    <Bar dataKey="delayedResponse" stackId="a" fill="#FF972E" name="Delayed response" />
                    <Bar dataKey="notResponded" stackId="a" fill="#FF4444" name="Not responded" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <hr className='border border-colour' />
              <div className='flex flex-col gap-2'>
                <div className='flex items-center gap-2 flex-wrap'>
                  <h3 className='font-semibold text-2xl'>1200</h3>
                  <p className='text-black-500 !text-sm'>Purchased leads</p>
                  <div className='px-2 py-1 flex items-center border border-colour rounded-3xl'>
                    <span className='text-sm'>Upgrade available: </span>
                    <p className='flex items-center gap-2 text-primary font-medium text-sm'>Get more leads <i className='icon icon-left-arrow !w-[6px] !h-[10px]'></i></p>
                  </div>
                </div>
              </div>

              <div 
                className="w-full bg-[#DEDAFF] rounded-full h-2 relative overflow-visible"
                onMouseEnter={() => setShowProgressTooltip(true)}
                onMouseLeave={() => setShowProgressTooltip(false)}
                onMouseMove={handleProgressMouseMove}
              >
                <div
                  className="bg-[linear-gradient(276.78deg,#A08BFF_12.73%,#6F5DED_66.26%)] h-2 rounded-full transition-all duration-300 relative"
                  style={{ width: `${progressPercentage}%` }}
                >
                  {showProgressTooltip && (
                    <div 
                      className="absolute bg-white border border-colour rounded-lg shadow-lg p-2 whitespace-nowrap z-10 pointer-events-none"
                      style={{
                        left: `${tooltipPosition.x}px`,
                        top: '-45px',
                        transform: 'translateX(-50%)'
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#6F5DED]"></div>
                        <span className="text-sm font-semibold">Leads Generated: {progressValue}</span>
                      </div>
                      <div className="absolute left-1/2 -bottom-1 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 items-start">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#C8C4FF]"></span>
                    <div className='flex items-center justify-between gap-4'>
                      <p className="text-sm text-black-500">Leads utilised</p>
                      <p className="text-xl font-semibold">1200</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#D6D3FF]"></span>
                    <div className='flex items-center justify-between gap-4'>
                      <p className="text-sm text-black-500">Potential leads</p>
                      <p className="text-xl font-semibold">300</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#6C63FF]"></span>
                    <div className='flex items-center justify-between gap-4'>
                      <p className="text-sm text-black-500">Leads generated</p>
                      <p className="text-xl font-semibold">827</p>
                    </div>
                  </div>
              </div>
          </div>
        </div>
      </div>

  </div>;
}

