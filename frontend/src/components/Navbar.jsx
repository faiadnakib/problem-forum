import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="bg-white shadow px-10 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-indigo-600">
        ProblemForum
      </Link>

      <div className="space-x-6">
        {!token ? (
          <>
            <Link className="hover:text-indigo-600" to="/login">Login</Link>
            <Link className="bg-indigo-600 text-white px-4 py-2 rounded-lg" to="/register">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link className="hover:text-indigo-600" to="/create">
              + Post Problem
            </Link>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;