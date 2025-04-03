import ProfileBanner from '../../components/ProfileBanner/index.jsx';
import UpdateProfile from '../../components/ClinicalProfile/index.jsx';
import AboutClinic from '../../components/AboutClinic/index.jsx';
import ClinicService from '../../components/ClinicService/index.jsx';
import VetAddress from '../../components/VetAddress/index.jsx';
import Separator from '../../components/Seperator/index.jsx';
import { useSelector } from 'react-redux';

const ClinicalProfile = () => {
  const { user } = useSelector((state) => state.auth);
  console.log(user);
  
  return (
    <div className="bg-white p-[30px] pb-[90px]">
      <ProfileBanner name={user?.hospitalDetails?.hospitalName || "Your Hospital"}/>
      <div className="px-4">
        <UpdateProfile/>
        <AboutClinic />
        <VetAddress/>
        <ClinicService />
        <Separator />
        <div className='my-6'>
          <p>News</p>
          <span className='text-[#838383] text-xs'>
            Select your services
          </span>
        </div>
      </div>
    </div>
  )
}


export default ClinicalProfile;