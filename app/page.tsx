export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-6">Next.js Authentication Demo</h1>
      <p className="text-xl text-gray-600 max-w-2xl mb-8">
        This is a complete implementation of Auth.js demonstrating Credentials flow, OAuth, Middleware Route Protection, and Role-Based Access Control (RBAC).
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-8 text-left">
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2">🛡️ Middleware</h3>
          <p className="text-gray-600 text-sm">Routes like /dashboard and /admin are strictly protected at the server edge using Next.js Middleware.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2">🔑 Roles (RBAC)</h3>
          <p className="text-gray-600 text-sm">Custom JWT callbacks inject 'admin' or 'user' roles into the session, allowing fine-grained authorization.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2">⚡ Providers</h3>
          <p className="text-gray-600 text-sm">Supports both standard Email/Password credentials and secure OAuth providers like GitHub.</p>
        </div>
      </div>
    </div>
  );
}
