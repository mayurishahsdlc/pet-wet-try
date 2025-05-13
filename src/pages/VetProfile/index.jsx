import { useParams } from 'react-router-dom';
import ProfileBanner from '../../components/ProfileBanner/index.jsx';
import cert1 from '../../images/cert1.svg';
import cert2 from '../../images/cert2.svg';
import { useEffect, useState } from 'react';
import { apiGET } from '../../utils/apiHelper.js';
import dayjs from 'dayjs';
import moment from 'moment/moment.js';

const VetProfile = () => {
  const { id } = useParams();
  const [vetDetails, setVetDetails] = useState(null);

  const getVetById = async (id) => {
    try {
      const response = await apiGET(`/vet/get-vet-by-id/${id}`);

      if (response.status == 200) {
        const data = response.data.data;
        setVetDetails({
          profilePic: data.profilePic || null,
          fullname: data.fullname || '',
          email: data.email || '',
          role: data.role || 'vet',
          contactNumber: data.contactNumber || '',
          address: data.address || '',
          specialization: data.specialization || '',
          workingDaysHours: {
            days: data.workingDaysHours?.days || [],
            hours: {
              start: dayjs(data.workingDaysHours?.hours?.start || new Date()),
              end: dayjs(data.workingDaysHours?.hours?.end || new Date()),
            },
          },
          calenderResource: data.calenderResource || false,
          contractBase: data.contractBase || '',
          individualVetService: data.individualVetService || '',
          healthInsurance: data.healthInsurance || '',
          birthDate: data.birthDate || '',
          licensureDetails: data.licensureDetails || '',
          divisions: data.divisions || '',
          language: data.language || '',
          certificationDocument: data.certificationDocument || null,
          documents: data.documents || null,
          notes: data.notes || '',
        });
      }
    } catch (error) {
      console.error('Error fetching file details:', error.message);
    }
  };

  console.log(id);

  useEffect(() => {
    if (id) {
      getVetById(id);
    }
  }, []);

  return (
    <div className="bg-white p-[30px]">
      <ProfileBanner name={vetDetails?.fullname} />
      <div className="px-[28px]">
        <div className="grid grid-cols-12 gap-6 ">
          <div className="col-span-7">
            <div className="space-y-2 text-gray-700 ">
              {[
                { label: 'Email Address:', value: vetDetails?.email },
                { label: 'Contact Number:', value: vetDetails?.contactNumber },
                { label: 'Address:', value: vetDetails?.address },
                {
                  label: 'Licence Number:',
                  value: vetDetails?.licensureDetails,
                },
                { label: 'Specialization:', value: vetDetails?.specialization },
                { label: 'Contract Base:', value: vetDetails?.contractBase },
                {
                  label: 'Birthday:',
                  value: moment(vetDetails?.birthDate).format('MM/DD/YYYY'),
                },
                { label: 'Language:', value: vetDetails?.language },
                {
                  label: 'Health Insurance:',
                  value: vetDetails?.healthInsurance,
                },
                {
                  label: 'General Working Days/Hours:',
                  value: '40 Hours a Week',
                },
                {
                  label: 'Calendar Resource:',
                  value: vetDetails?.calenderResource,
                },
                { label: 'Division:', value: vetDetails?.divisions },
                { label: 'Note:', value: vetDetails?.notes },
              ].map((item, index) => (
                <div key={index} className="flex items-center py-2 space-x-2">
                  <p className="text-texttertiary font-semibold">
                    {item.label}
                  </p>
                  <p className="">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-5 ">
            <h2 className="text-texttertiary text-xl">
              Certification and Documents :
            </h2>
            <div className="grid grid-cols-2 gap-4 mt-7">
              <img src={cert1} alt="Certification 1" className="w-full" />
              <img src={cert2} alt="Certification 2" className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VetProfile;
