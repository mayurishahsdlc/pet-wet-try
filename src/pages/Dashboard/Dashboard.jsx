import React, { useState } from 'react';
// import starIcon from "../../images/icon/star-icon.svg";
// import ellipsis from "../../images/icon/ellipsis.svg";
import { useSelector } from 'react-redux';
import AddEBranchModal from '../../components/Modals/AddEBranchModal';

const Dashboard = () => {
  const { user } = useSelector(state => state.auth)
  const [showAddEBranchModal, setShowAddEBranchModal] = useState(false);

  const getGreeting = () => {
    const currentHour = new Date().getHours();

    if (currentHour < 12) {
      return 'Good Morning';
    } else if (currentHour < 18) {
      return 'Good Afternoon';
    } else {
      return 'Good Evening';
    }
  };

  return (
    <>
      <div className="flex flex-col gap-4 text-textcolor bg-primary rounded-lg ">
        <div className="flex flex-col lg:flex-row md:flex-col gap-5">
          <div className="flex flex-col sm:flex-row w-full lg:gap-5">

            <div className="flex flex-row md:flex-row w-full bg-layerWhite p-4 rounded-xl sm:p-8">

              <div className='w-full'>
                <div>
                  <span className='text-2xl font-semibold'>
                    {getGreeting()},  {user?.firstName ? user?.firstName : ""}
                  </span>
                </div>
                <br />
                <div>
                  <span>
                    You recently completed the “Project launch” task  and achieved the “milestone 5” goal congratulations on your progress!
                  </span>
                </div>
                {/* <br /> */}
                {/* <div className='text-lg '>
                  What would you  like to do today?
                </div> */}
                <br />
                <div className='flex gap-4'>
                  <div>
                    <button className='px-12 py-2 bg-secondary rounded-full text-textsecondary text-xs'>Complete Profile</button>
                  </div>
                  <div>
                    <button className='px-8 py-2 bg-secondary rounded-full text-textsecondary text-xs'>Apply for Payment Card  </button>
                  </div>
                  <div>
                    <button className='px-18 py-2 bg-secondary rounded-full text-textsecondary text-xs'>Set KPI'S</button>
                  </div>
                </div>
                <br />
                <div className='relative'>
                  <input
                    className="w-full  bg-primary text-[#929292] placeholder-[#929292] placeholder:text-sm  rounded-2xl h-9 px-4 outline-none focus:ring-2 focus:ring-secondary"
                    type="text"
                    placeholder="Enter Your Next task or goal"
                  />
                  <svg className='absolute right-3 top-3' width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M10.22 0.21934C10.3606 0.0788894 10.5512 0 10.75 0C10.9488 0 11.1394 0.0788894 11.28 0.21934L17.28 6.21934C17.4205 6.35997 17.4993 6.55059 17.4993 6.74934C17.4993 6.94809 17.4205 7.13871 17.28 7.27934L11.28 13.2793C11.2113 13.353 11.1285 13.4121 11.0365 13.4531C10.9445 13.4941 10.8452 13.5162 10.7445 13.5179C10.6438 13.5197 10.5438 13.5012 10.4504 13.4635C10.357 13.4257 10.2722 13.3696 10.201 13.2984C10.1297 13.2272 10.0736 13.1423 10.0359 13.0489C9.99816 12.9555 9.97963 12.8555 9.98141 12.7548C9.98318 12.6541 10.0052 12.5548 10.0462 12.4628C10.0872 12.3708 10.1463 12.288 10.22 12.2193L14.94 7.49934H0.75C0.551088 7.49934 0.360322 7.42032 0.21967 7.27967C0.0790175 7.13902 0 6.94825 0 6.74934C0 6.55043 0.0790175 6.35966 0.21967 6.21901C0.360322 6.07836 0.551088 5.99934 0.75 5.99934H14.94L10.22 1.27934C10.0795 1.13871 10.0007 0.948091 10.0007 0.74934C10.0007 0.550589 10.0795 0.359965 10.22 0.21934Z" fill="#929292" />
                  </svg>

                </div>
              </div>

            </div>
          </div>

        </div>

        <div className='flex justify-between'>
          <div>
            <span className='font-semibold text-lg'>
              E-branches
            </span>
          </div>
          {/* <div className='flex gap-4'>
            <div>
              <button className='px-12 py-2 bg-secondary rounded-full text-textsecondary text-xs'>Complete Profile</button>
            </div>
            <div>
              <button className='px-8 py-2 bg-secondary rounded-full text-textsecondary text-xs'>Apply for Payment Card  </button>
            </div>
            <div>
              <button className='px-18 py-2 bg-secondary rounded-full text-textsecondary text-xs'>Set KPI'S</button>
            </div>
            <div>
              <button className='px-8 py-2 bg-secondary rounded-full text-textsecondary text-xs'>Run for Growth Analysis</button>
            </div>
          </div> */}
        </div>
        <div className='w-full  flex gap-4'>
          <div className='w-1/4 bg-layerWhite rounded-xl p-4'>
            <div className='flex justify-between items-center'>
              <div>
                <div className='flex items-center gap-2'>
                  <span> Tech Innovators Inc </span>
                  {/*<img width={16} src={starIcon} alt="img" />*/}
                </div>
              </div>
              <div>
                {/*<img width={20} src={ellipsis} alt="img" />*/}
              </div>
            </div>
            <div>
              <button className=' my-4 px-8 py-1 border-2 border-secondary rounded-full text-xs'>Location 1</button>
            </div>
            <div className="space-y-4">
              {/* Onboarding */}
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <div>Onboarding</div>
                  <div>81%</div>
                </div>
                <div className="w-full h-2 bg-white border border-secondary rounded-full mt-1">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "81%" }}></div>
                  {/* <div className="w-full h-2 bg-green-100 rounded-full mt-1">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: "81%" }}></div> */}
                </div>
              </div>

              {/* Market Entry */}
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <div>Market Entry</div>
                  <div>51%</div>
                </div>
                <div className="w-full h-2 bg-white border border-secondary rounded-full mt-1">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "51%" }}></div>
                  {/* <div className="w-full h-2 bg-red-100 rounded-full mt-1">
                  <div className="h-full bg-red-500 rounded-full" style={{ width: "51%" }}></div> */}
                </div>
              </div>

              {/* Accounting */}
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <div>Accounting</div>
                  <div>60%</div>
                </div>
                <div className="w-full h-2 bg-white border border-secondary rounded-full mt-1">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "60%" }}></div>
                  {/* <div className="w-full h-2 bg-yellow-100 rounded-full mt-1">
                  <div className="h-full bg-yellow-500 rounded-full" style={{ width: "60%" }}></div> */}
                </div>
              </div>
            </div>

            {/* <div>
              <button className='px-4 py-2 bg-secondary rounded-full text-textsecondary text-xs'>Make Primary Business</button>
            </div> */}
            <div>

            </div>
          </div>
          <div className='w-1/4 bg-layerWhite rounded-xl p-4'>
            <div className='flex justify-between items-center'>
              <div>
                <div className='flex items-center gap-2'>
                  <span> Tech Innovators Inc </span>
                  {/*<img width={16} src={starIcon} alt="img" />*/}
                </div>
              </div>
              <div>
                {/*<img width={20} src={ellipsis} alt="img" />*/}
              </div>
            </div>
            <div>
              <button className='my-4 px-8 py-1 border-2 border-secondary rounded-full text-xs'>Location 2</button>
            </div>
            <div className="space-y-4">
              {/* Onboarding */}
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <div>Onboarding</div>
                  <div>81%</div>
                </div>
                <div className="w-full h-2 bg-white border border-secondary rounded-full mt-1">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "81%" }}></div>
                  {/* <div className="w-full h-2 bg-green-100 rounded-full mt-1">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: "81%" }}></div> */}
                </div>
              </div>

              {/* Market Entry */}
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <div>Market Entry</div>
                  <div>51%</div>
                </div>
                <div className="w-full h-2 bg-white border border-secondary rounded-full mt-1">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "51%" }}></div>
                  {/* <div className="w-full h-2 bg-red-100 rounded-full mt-1">
                  <div className="h-full bg-red-500 rounded-full" style={{ width: "51%" }}></div> */}
                </div>
              </div>

              {/* Accounting */}
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <div>Accounting</div>
                  <div>60%</div>
                </div>
                <div className="w-full h-2 bg-white border border-secondary rounded-full mt-1">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "60%" }}></div>
                  {/* <div className="w-full h-2 bg-yellow-100 rounded-full mt-1">
                  <div className="h-full bg-yellow-500 rounded-full" style={{ width: "60%" }}></div> */}
                </div>
              </div>
            </div>

            <div>
            </div>
          </div>
          <div className='w-1/4 bg-layerWhite rounded-xl p-4'>
            <div>

            </div>
            <div className='flex justify-between items-center'>
              <div>
                <div className='flex items-center gap-2'>
                  <span> Tech Innovators Inc </span>
                  {/*<img width={16} src={starIcon} alt="img" />*/}
                </div>
              </div>
              <div>
                {/*<img width={20} src={ellipsis} alt="img" />*/}
              </div>
            </div>
            <div>
              <button className='my-4 px-8 py-1 border-2 border-secondary rounded-full text-xs'>Location 3</button>
            </div>
            <div className="space-y-4">
              {/* Onboarding */}
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <div>Onboarding</div>
                  <div>81%</div>
                </div>
                <div className="w-full h-2 bg-white border border-secondary rounded-full mt-1">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "81%" }}></div>
                  {/* <div className="w-full h-2 bg-green-100 rounded-full mt-1">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: "81%" }}></div> */}
                </div>
              </div>

              {/* Market Entry */}
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <div>Market Entry</div>
                  <div>51%</div>
                </div>
                <div className="w-full h-2 bg-white border border-secondary rounded-full mt-1">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "51%" }}></div>
                  {/* <div className="w-full h-2 bg-red-100 rounded-full mt-1">
                  <div className="h-full bg-red-500 rounded-full" style={{ width: "51%" }}></div> */}
                </div>
              </div>

              {/* Accounting */}
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <div>Accounting</div>
                  <div>60%</div>
                </div>
                {/* <div className="w-full h-2 bg-yellow-100 rounded-full mt-1">
                  <div className="h-full bg-yellow-500 rounded-full" style={{ width: "60%" }}></div> */}
                <div className="w-full h-2 bg-white border border-secondary rounded-full mt-1">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "60%" }}></div>
                </div>
              </div>
            </div>

            <div>
            </div>
          </div>
          <div className='w-1/4 bg-layerWhite rounded-xl p-4 flex justify-center items-center'>
            <div className='flex flex-col items-center justify-center cursor-pointer'
              onClick={() => {
                setShowAddEBranchModal(true);
              }}
            >
              <div className='text-4xl font-thin'>
                +
              </div>
              <div className='font-semibold'>
                Add e-branches
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='text-center mt-10'>Map Integration Here</div>
      {showAddEBranchModal &&
        <AddEBranchModal isOpen={showAddEBranchModal} closeModal={setShowAddEBranchModal} />
      }
    </>
  );
};

export default Dashboard;
