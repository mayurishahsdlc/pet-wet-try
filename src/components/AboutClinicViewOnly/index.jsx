import Separator from '../Seperator/index.jsx';

const AboutClinicViewOnly = ({ clinicDetails }) => {
  return (
    <div className="mt-4">
      <h2 className="font-medium text-black mb-[13px]">About</h2>
      <p className="text-[#838383] text-sm font-normal mb-6">
        {clinicDetails?.about}
      </p>
      <Separator />
    </div>
  )
}

export default AboutClinicViewOnly;