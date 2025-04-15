import Separator from '../Seperator/index.jsx';

const AboutClinic = ({ aboutClinic, setAboutClinic }) => {
  const handleChange = (e) => {
    setAboutClinic(e.target.value);
  };

  return (
    <div className="mt-4">
      <h2 className="font-medium text-black mb-[13px]">About <span className='text-red-600'>*</span></h2>
      <p className="text-[#838383] text-sm font-normal mb-6">
        <textarea
          className='w-full border-2 rounded-xl p-2 outline-none hover:border-secondary2'
          value={aboutClinic}
          onChange={handleChange}
          required={true}
          placeholder="Enter about hospital"
        />
      </p>
      <Separator />
    </div>
  );
};

export default AboutClinic;
