import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        
        {/* Error Code */}
        <h1 className="text-8xl font-extrabold text-primary">
          404
        </h1>

        {/* Title */}
        <h2 className="text-3xl font-bold mt-4">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-base-content/70 mt-3">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <Link to="/">
            <button className="btn btn-primary">
              Go Home
            </button>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="btn btn-outline"
          >
            Go Back
          </button>
        </div>

        {/* Small Footer Text */}
        <p className="mt-8 text-sm text-base-content/50">
          Error Code: 404
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;