function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-6 text-indigo-600">
          Welcome, {user?.name} 👋
        </h1>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-indigo-50 p-6 rounded-xl">
            <h2 className="font-semibold text-gray-700">Email</h2>
            <p className="text-gray-600">{user?.email}</p>
          </div>

          <div className="bg-purple-50 p-6 rounded-xl">
            <h2 className="font-semibold text-gray-700">User ID</h2>
            <p className="text-gray-600">{user?._id}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;