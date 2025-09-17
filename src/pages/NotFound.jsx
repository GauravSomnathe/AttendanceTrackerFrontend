function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-5xl font-bold text-indigo-600">404</h1>
      <p className="text-lg text-gray-600 mt-2">Page Not Found</p>
      <a
        href="/"
        className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
      >
        Go Home
      </a>
    </div>
  );
}

export default NotFound;
