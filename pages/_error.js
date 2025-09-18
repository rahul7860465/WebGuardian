function Error({ statusCode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-6xl font-bold text-blue-700 mb-4">{statusCode || 'Error'}</h1>
      <h2 className="text-2xl font-semibold mb-4">Something went wrong</h2>
      <p className="mb-8 text-gray-600">Sorry, an unexpected error has occurred.</p>
      <a href="/" className="bg-blue-700 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-blue-800 transition">Go Home</a>
    </div>
  );
}

Error.getInitialProps = ({ res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default Error;
