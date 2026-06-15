import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="bg-white p-8 rounded-lg shadow-md border-2 border-red-200 mt-10">
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-3xl font-bold text-red-600">Admin Control Panel</h1>
        <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded border border-red-400">Strictly Protected</span>
      </div>
      
      <p className="text-gray-600 mb-6">
        Welcome to the highly sensitive admin area, <span className="font-bold">{session?.user?.name}</span>. 
        If you are seeing this page, it means the middleware has successfully verified your JWT and confirmed your role is strictly exactly <code>"admin"</code>.
      </p>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-gray-100 rounded border">
           <h3 className="font-bold text-gray-700">Manage Users</h3>
           <p className="text-sm text-gray-500">Only visible to admins.</p>
           <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded text-sm">View Database</button>
        </div>
        <div className="p-4 bg-gray-100 rounded border">
           <h3 className="font-bold text-gray-700">System Logs</h3>
           <p className="text-sm text-gray-500">Only visible to admins.</p>
           <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded text-sm">View Logs</button>
        </div>
      </div>
    </div>
  );
}
