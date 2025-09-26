import { Search } from "lucide-react";
import { Link } from "react-router";
import sss from "../assets/sss.jpg";
import { useState} from "react";

const Navbar = () => {

  const [dark, setDark] = useState(false);
  const items = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Tasks",
      path: "/tasks",
    },
    {
      name: "Completed",
      path: "/completed",
    },
  ];

  return (
    <div className="shadow-xl bg-black text-white ">
      <div className="navbar max-w-6xl shadow-xs  mx-auto flex justify-between p-5 rounded-b-xl items-center">
        <div className="h-15 w-15 flex items-center justify-center">
          <img src={sss} alt="logo" className="rounded-full" />
        </div>

        <div className=" hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-10 cursor-pointer">
            {items?.map((item, index) => (
              <li key={index}>
                <Link to={item.path}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* <div className="border px-2 gap- items-center justify-center py-1.5 rounded-2xl flex">
          <Search className="text-gray-500" />
          <input
            type="text"
            required
            placeholder="search"
            className="outline-none justify-center items-center rounded-xl px-2 "
          />
        </div> */}

        <div className="flex space-x-5">
          <div className="dropdown sm:hidden pr-10">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {items?.map((item, index) => (
                <li key={index}>
                  <Link to={items.path}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={dark ? "dark" : ""}>
            <button
              onClick={() => setDark(!dark)}
              className="px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-blue-500 dark:bg-yellow-500 dark:hover:bg-yellow-400 transition"
            >
              {dark ? "Light Mode" : "Dark Mode"}
            </button>
          </div>

          <button className="btn btn-warning">Sign Up</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
