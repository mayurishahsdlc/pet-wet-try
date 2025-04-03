import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-black p-6">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl mt-4">Oops! The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="mt-6 flex items-center gap-2 text-lg font-medium text-[#30d5c8] hover:underline"
      >
        &#8592; Go back home
      </Link>
    </div>
  );
};

export default PageNotFound;
