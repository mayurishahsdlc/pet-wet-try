import examinationIcon from '../../images/services/examination.svg';
import surgicalIcon from '../../images/services/surgical.svg';
import protectionIcon from '../../images/services/protection.svg';
import petVaccinationIcon from '../../images/services/pet-vaccine.svg';
import servicePawIcon from '../../images/services/servicePaws.svg';
import consultationIcon from '../../images/services/consultation.svg';

export const services = [
  { title: "Examination Treatment", icon: servicePawIcon },
  { title: "Surgical Consultation", icon: surgicalIcon },
  { title: "Others", icon: protectionIcon },
  { title: "Annual Vaccination", icon: petVaccinationIcon },
  { title: "Initial Vaccination/Consultation", icon: consultationIcon },
  { title: "Geriatric Examination", icon: examinationIcon },
].map(service => ({
  ...service,
  duration: "30 Minutes",
  description: "Porem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis."
}));

export const ServiceCard = ({ title, duration, description, icon }) => (
  <div className="flex items-center gap-4 pt-[9px] pl-[13px] pb-[13px] pr-9 bg-bg2 rounded-[10px] shadow-sm">
    <img src={icon} alt={title} />
    <div>
      <h3 className="text-[16px] leading-[20px] font-medium">{title}</h3>
      <p className="text-[10px] leading-[20px] font-medium">{duration}</p>
      <p className="text-[11px] leading-[15px] font-medium mt-[8px]">{description}</p>
    </div>
  </div>
);

const ClinicService = () => {
  return (
    <div className="mt-7">
      <div className="flex justify-between mb-4">
        <div>
          <h2 className="text-[20px] font-medium mb-[7px]">Services</h2>
          <p className="text-textColor2 text-[16px] font-normal">Select your Services</p>
        </div>
        <div>
          <button className="px-6 py-3 bg-secondary text-white text-[16px] font-medium rounded-[12px]">
            Add Services
          </button>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </div>
  );
};

export default ClinicService;
