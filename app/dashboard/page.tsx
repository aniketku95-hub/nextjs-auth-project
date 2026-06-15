import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function DashboardPage({ searchParams }: { searchParams: { error?: string } }) {
  // Server-side session retrieval
  const session = await getServerSession(authOptions);

  // Redundant check (Middleware handles this, but good practice for server components)
  if (!session) {
    redirect('/login');
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 mt-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Dashboard (Protected Route)</h1>
      
      {searchParams.error === "unauthorized" && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
          <p className="font-bold">Access Denied</p>
          <p>You attempted to access the Admin Area without Administrator privileges.</p>
        </div>
      )}

      <p className="text-gray-600 mb-6">Welcome back, <span className="font-bold text-blue-600">{session.user?.name}</span>! You have successfully bypassed the middleware protection.</p>
      
      <div className="bg-gray-50 p-4 rounded border font-mono text-sm overflow-x-auto">
        <p className="font-bold mb-2">Your Current JWT Session Data:</p>
        <pre>{JSON.stringify(session, null, 2)}</pre>
      </div>
    </div>
  );
}
