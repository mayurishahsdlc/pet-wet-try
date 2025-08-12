import LocateAddressViewOnly from '../LocateAddressViewOnly/index.jsx';
import Separator from '../Seperator/index.jsx';

const VetAddressViewOnly = ({ clinicDetails }) => {

  console.log(clinicDetails);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-7 mb-7">
  {/* Left Column (35%) */}
  <div className="sm:col-span-4 w-full">
    <h2 className="font-medium">Location</h2>
    <div className="flex flex-col gap-4 mt-6">
      <p className="break-words">
        <span className="text-sm font-medium">Street Name :</span>{" "}
        <span className="text-textsecondary break-words whitespace-normal">
          {clinicDetails?.location?.street}
        </span>
      </p>
      <p className="break-words">
        <span className="text-sm font-medium">Zip Code :</span>{" "}
        <span className="text-textsecondary break-words whitespace-normal">
          {clinicDetails?.location?.zipcode}
        </span>
      </p>
      <p className="break-words">
        <span className="text-sm font-medium">City :</span>{" "}
        <span className="text-textsecondary break-words whitespace-normal">
          {clinicDetails?.location?.city}
        </span>
      </p>
    </div>
  </div>

  {/* Right Column (65%) */}
  <div className="sm:col-span-8 w-full flex items-center justify-center min-h-[230px]">
    <LocateAddressViewOnly
      coordinates={{
        lat: clinicDetails?.location?.lat,
        lng: clinicDetails?.location?.lng,
      }}
    />
  </div>
</div>


      <Separator />
    </>
  );
};

export default VetAddressViewOnly;
