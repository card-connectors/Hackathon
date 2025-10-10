import PastDealsCards from "../components/PastDealsCards"


function PastDeals() {
  return (
    
    <>
    
    {/* Header */}
        <div className="mb-8 p-3 mx-3 mt-2">
          <h2 className="text-3xl font-bold text-gray-900 ">Past Deals</h2>
          <p className="text-gray-600 mt-2">Review and rate your completed transactions</p>
        </div>
    <PastDealsCards/>
    </>
  )
}

export default PastDeals