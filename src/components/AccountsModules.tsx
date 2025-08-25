import React from 'react';

interface AccountsModulesProps {
  className?: string;
}

const AccountsModules: React.FC<AccountsModulesProps> = ({ className = '' }) => {
  return (
    <section className={`w-full h-[1400px] ${className}`}>
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-regular text-black mb-6">
        Technology Solutions
      </h2>
      {/* Two Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px] h-full">
        {/* Left Module: Accounts payable */}
        <div className="bg-[#F1F2F4] rounded-[40px] p-10 h-full flex flex-col justify-center">
          <div className="mb-6">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-regular text-black mb-2">Accounts payable</h3>
            <p className="text-gray-600">Manage, pay and reconcile all business bills</p>
          </div>
          
          {/* Space for visual representation */}
          <div className="relative h-64 bg-white rounded-[16px] p-4 mb-4">
            {/* Background invoices space */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-gray-400 text-sm">Space for invoice visualization</div>
            </div>
            
            {/* Foreground UI Card */}
            <div className="relative z-10 bg-white rounded-[12px] p-4 shadow-sm">
              {/* Header */}
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center mr-3">
                  <div className="relative w-4 h-4">
                    <div className="absolute inset-0 bg-purple-400 rounded-full opacity-60"></div>
                    <div className="absolute inset-1 bg-purple-600 rounded-full opacity-80"></div>
                  </div>
                </div>
                <div>
                  <div className="font-medium text-black">Matango Inc</div>
                  <div className="text-sm text-gray-600">finance@matango.io</div>
                </div>
              </div>
              
              {/* Invoice Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-600">Invoice no.</div>
                  <div className="font-medium text-black">MI-1033</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Amount</div>
                  <div className="font-medium text-black">$11,000.00</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Due date</div>
                  <div className="font-medium text-black">Jul 30, 2024</div>
                </div>
              </div>
              
              {/* Action Button */}
              <button className="w-full bg-black text-white rounded-lg py-2 px-4 flex items-center justify-center">
                <span>Pay</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Right Module: Accounts receivable */}
        <div className="bg-[#F1F2F4] rounded-[40px] p-10 h-full flex flex-col justify-center">
          <div className="mb-6">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-regular text-black mb-2">Accounts receivable</h3>
            <p className="text-gray-600">Send invoices, set reminders and get paid</p>
          </div>
          
          {/* Space for visual representation */}
          <div className="relative h-64 bg-white rounded-[16px] p-4 mb-4">
            {/* Background orange card space */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-gray-400 text-sm">Space for payment interface</div>
            </div>
            
            {/* Foreground UI Card */}
            <div className="relative z-10 bg-white rounded-[12px] p-4 shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">A</span>
                  </div>
                  <div>
                    <div className="font-medium text-black">Alice Inc</div>
                    <div className="text-sm text-gray-600">AL-302</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-black text-lg">$11,000.00</div>
                </div>
              </div>
              
              {/* Payment Method Selection */}
              <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
                <button className="flex-1 py-1 px-3 text-sm rounded-md">Bank</button>
                <button className="flex-1 py-1 px-3 text-sm rounded-md bg-white shadow-sm">Card</button>
                <button className="flex-1 py-1 px-3 text-sm rounded-md">Pay Later</button>
                </div>
              
              {/* Card Details */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-6 h-4 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">... 9460</span>
                </div>
                <div className="flex space-x-2 text-sm text-gray-600">
                  <span>03/27</span>
                  <span>777</span>
                </div>
              </div>
            </div>
          </div>
        </div>

                {/* Left Module: Accounts payable */}
                <div className="bg-[#F1F2F4] rounded-[40px] p-10 h-full flex flex-col justify-center">
          <div className="mb-6">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-regular text-black mb-2">Accounts payable</h3>
            <p className="text-gray-600">Manage, pay and reconcile all business bills</p>
          </div>
          
          {/* Space for visual representation */}
          <div className="relative h-64 bg-white rounded-[16px] p-4 mb-4">
            {/* Background invoices space */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-gray-400 text-sm">Space for invoice visualization</div>
            </div>
            
            {/* Foreground UI Card */}
            <div className="relative z-10 bg-white rounded-[12px] p-4 shadow-sm">
              {/* Header */}
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center mr-3">
                  <div className="relative w-4 h-4">
                    <div className="absolute inset-0 bg-purple-400 rounded-full opacity-60"></div>
                    <div className="absolute inset-1 bg-purple-600 rounded-full opacity-80"></div>
                  </div>
                </div>
                <div>
                  <div className="font-medium text-black">Matango Inc</div>
                  <div className="text-sm text-gray-600">finance@matango.io</div>
                </div>
              </div>
              
              {/* Invoice Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-600">Invoice no.</div>
                  <div className="font-medium text-black">MI-1033</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Amount</div>
                  <div className="font-medium text-black">$11,000.00</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Due date</div>
                  <div className="font-medium text-black">Jul 30, 2024</div>
                </div>
              </div>
              
              {/* Action Button */}
              <button className="w-full bg-black text-white rounded-lg py-2 px-4 flex items-center justify-center">
                <span>Pay</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Right Module: Accounts receivable */}
        <div className="bg-[#F1F2F4] rounded-[40px] p-10 h-full flex flex-col justify-center">
          <div className="mb-6">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-regular text-black mb-2">Accounts receivable</h3>
            <p className="text-gray-600">Send invoices, set reminders and get paid</p>
          </div>
          
          {/* Space for visual representation */}
          <div className="relative h-64 bg-white rounded-[16px] p-4 mb-4">
            {/* Background orange card space */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-gray-400 text-sm">Space for payment interface</div>
            </div>
            
            {/* Foreground UI Card */}
            <div className="relative z-10 bg-white rounded-[12px] p-4 shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">A</span>
                  </div>
                  <div>
                    <div className="font-medium text-black">Alice Inc</div>
                    <div className="text-sm text-gray-600">AL-302</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-black text-lg">$11,000.00</div>
                </div>
              </div>
              
              {/* Payment Method Selection */}
              <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
                <button className="flex-1 py-1 px-3 text-sm rounded-md">Bank</button>
                <button className="flex-1 py-1 px-3 text-sm rounded-md bg-white shadow-sm">Card</button>
                <button className="flex-1 py-1 px-3 text-sm rounded-md">Pay Later</button>
                </div>
              
              {/* Card Details */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-6 h-4 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">... 9460</span>
                </div>
                <div className="flex space-x-2 text-sm text-gray-600">
                  <span>03/27</span>
                  <span>777</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccountsModules; 