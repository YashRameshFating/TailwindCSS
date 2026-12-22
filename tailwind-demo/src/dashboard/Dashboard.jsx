function Dashboard() {
  return (
    <div className="min-h-screen flex bg-gray-100">

        {/* Sidebar */}
        <div className="w-64 min-h-screen bg-gray-900 text-white p-5">
            <div className="flex flex-col gap-3">
                <h1 className="font-bold text-xl mb-8">My Dashboard</h1>
                <h2 className="hover:bg-gray-700 p-3 rounded-lg cursor-pointer">Home</h2>
                <h2 className="hover:bg-gray-700 p-3 rounded-lg cursor-pointer">Profile</h2>
              <h2 className="hover:bg-gray-700 p-3 rounded-lg cursor-pointer">Settings</h2>
            </div>
        </div>  
      
        {/* Main content */}
        <div className="flex-1 p-6 flex flex-col">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
              <h1 className="text-xl font-bold">Dashboard Overview</h1>
              <p className="text-gray-500 text-sm">Welcome back, Yash!</p>
            </div>
          <div className="grid grid-cols-3 gap-6 mt-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                  <p className="text-gray-500">Total Users</p>
                  <h1 className="text-2xl font-bold">1250</h1>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-500">Revenue</p>
                <h2 className="text-2xl font-bold text-green-600">₹45,000</h2>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
              <p className="text-gray-500">Orders</p>
              <h2 className="text-2xl font-bold text-purple-600">320</h2>
           </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mt-6">
              <h2 className="text-xl font-bold">Recent Activity</h2>
              <table className="w-full mt-5">
                <thead>
                  <tr>
                    <th className="text-left text-gray-500">Activity</th>
                    <th className="text-left text-gray-500">Date</th>
                    <th className="text-left text-gray-500">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {/* Activity records go here */}
                  <tr>
                  <td className="py-4">New user registered</td>
                  <td className="py-4">22 Dec 2026</td>
                  <td className="py-4">
                    <span className="text-green-600 bg-green-100 px-3 py-1 rounded-full">
                      Completed
                    </span>
                  </td>
                  </tr>
                 <tr>
                  <td className="py-4">Payment received</td>
                  <td className="py-4">22 Dec 2026</td>
                  <td className="py-4">
                    <span className="text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full">
                      Pending
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-4">New order placed</td>
                  <td className="py-4">21 Dec 2026</td>
                  <td className="py-4">
                    <span className="text-green-600 bg-green-100 px-3 py-1 rounded-full">
                      Completed
                    </span>
                  </td>
                </tr>
                </tbody>
              </table>
              {/* <p className="text-gray-500 text-sm mt-1">Here's what's happening in your dashboard.</p> */}
          </div>
        </div>
       
    </div>
  )
}

export default Dashboard