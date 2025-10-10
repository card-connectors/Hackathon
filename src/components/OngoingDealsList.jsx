import CashToCreditList from "./CashToCreditList";



const OngoingDealsList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-4">
      <CashToCreditList/>
    </div>
  );
};

export default OngoingDealsList;
