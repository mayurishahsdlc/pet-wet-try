import LocateAddressViewOnly from '../LocateAddressViewOnly/index.jsx';
import Separator from '../Seperator/index.jsx';

const VetAddressViewOnly = ({ clinicDetails }) => {

  console.log(clinicDetails);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-7 mb-7">
        {/* Left Column (35%) */}
        <div className="sm:col-span-4">
          <h2 className="font-medium">Location</h2>
          <div className="flex flex-col gap-4 mt-6">
            <p>
              <span className="text-sm font-medium">Street Name :</span>{" "}
              <span className="text-textsecondary">
                {clinicDetails?.location?.street}
              </span>
            </p>
            <p>
              <span className="text-sm font-medium">Zip Code :</span>{" "}
              <span className="text-textsecondary">
                {clinicDetails?.location?.city}
              </span>
            </p>
            <p>
              <span className="text-sm font-medium">City :</span>{" "}
              <span className="text-textsecondary">
                {clinicDetails?.location?.zipcode}
              </span>
            </p>
          </div>
        </div>

        {/* Right Column (65%) */}
        <div className="sm:col-span-8 flex items-center justify-center h-[196px]">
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
