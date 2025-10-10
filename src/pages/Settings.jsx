import CreditCardDetails from "../components/CreditCardDetails";
import PersonalInfo from "../components/PersonalInfo";


const Settings = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-10">
      <PersonalInfo />
      <CreditCardDetails/>

    </div>
  );
};

export default Settings;
