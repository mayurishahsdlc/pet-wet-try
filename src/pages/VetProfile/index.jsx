import ProfileBanner from '../../components/ProfileBanner/index.jsx';
import cert1 from '../../images/cert1.svg';
import cert2 from '../../images/cert2.svg';

const VetProfile = () => {
  return (
    <div className="bg-white p-[30px]">
      <ProfileBanner name="Dr. Robert Steve" />
      <div className="px-[28px]">
        <div className="grid grid-cols-12 gap-6 ">
          <div className="col-span-7">
            <div className="space-y-2 text-gray-700 ">
              {[
                { label: 'Email Address:', value: 'robert@gmail.com' },
                { label: 'Contact Number:', value: '876543210' },
                {
                  label: 'Address:',
                  value: 'Street - 234 North Poles, New Way, Germany',
                },
                { label: 'Licence Number:', value: '6314399433' },
                { label: 'Specialization:', value: 'Cardiologist' },
                { label: 'Contract Base:', value: 'Fulltime' },
                { label: 'Birthday:', value: '16th March 2025' },
                { label: 'Language:', value: 'English' },
                { label: 'Health Insurance:', value: 'English' },
                {
                  label: 'General Working Days/Hours:',
                  value: '40 Hours a Week',
                },
                { label: 'Calendar Resource:', value: '8' },
                { label: 'Division:', value: '8' },
                { label: 'Note:', value: 'ysty6r6' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 text-[20px] leading-[32px]"
                >
                  <p className="text-texttertiary mb-5 font-semibold">
                    {item.label}
                  </p>
                  <p className="pb-5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-5 ">
            <h2 className="text-texttertiary text-[32px] leading-[53px]">
              Certification and Documents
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
