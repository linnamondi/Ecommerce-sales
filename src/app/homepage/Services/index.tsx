function Services(){
    return (
        <div className="flex justify-center gap-16 py-10 bg-white">
  <div className="flex flex-col items-center max-w-xs">
    <div className="bg-gray-300 rounded-full p-4 mb-4">
      <img src="/images/delivery2.png" alt="Free and Fast Delivery" className="w-10 h-10" />
    </div>
    <h3 className="font-bold text-center text-black mb-1">FREE AND FAST DELIVERY</h3>
    <p className="text-center text-gray-600 text-sm">Free delivery for all orders over $140</p>
  </div>
  <div className="flex flex-col items-center max-w-xs">
    <div className="bg-gray-300 rounded-full p-4 mb-4">
      <img src="/images/earphones.png" alt="24/7 Customer Service" className="w-10 h-10" />
    </div>
    <h3 className="font-bold text-center text-black mb-1">24/7 CUSTOMER SERVICE</h3>
    <p className="text-center text-gray-600 text-sm">Friendly 24/7 customer support</p>
  </div>
  <div className="flex flex-col items-center max-w-xs">
    <div className="bg-gray-300 rounded-full p-4 mb-4">
      <img src="/images/gurantee.png" alt="Money Back Guarantee" className="w-10 h-10" />
    </div>
    <h3 className="font-bold text-center text-black mb-1">MONEY BACK GUARANTEE</h3>
    <p className="text-center text-gray-600 text-sm">We return money within 30 days</p>
  </div>
</div>

    )
}
export default Services;