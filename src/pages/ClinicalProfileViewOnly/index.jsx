import ProfileBanner from '../../components/ProfileBanner/index.jsx';
import UpdateProfileViewOnly from '../../components/ClinicalProfileViewOnly/index.jsx';
import AboutClinicViewOnly from '../../components/AboutClinicViewOnly/index.jsx';
import ClinicServiceViewOnly from '../../components/ClinicServiceViewOnly/index.jsx';
import VetAddressViewOnly from '../../components/VetAddressViewOnly/index.jsx';
import Separator from '../../components/Seperator/index.jsx';
import { useSelector } from 'react-redux';

const ClinicalProfile = () => {
  const { user } = useSelector((state) => state.auth);
  
  return (
    <div className="bg-white p-[30px] pb-[90px]">
      <ProfileBanner name={user?.hospitalDetails?.hospitalName || "Your Hospital"}/>
      <div className="px-4">
        <UpdateProfileViewOnly/>
        <AboutClinicViewOnly />
        <VetAddressViewOnly/>
        <ClinicServiceViewOnly />
        <Separator />
        <div className='my-6'>
          <p>News</p>
          <span className='text-[#838383] text-xs'>
            
          </span>
        </div>
      </div>
    </div>
  )
}


export default ClinicalProfile;