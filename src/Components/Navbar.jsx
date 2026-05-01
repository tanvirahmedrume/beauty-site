import logo_icon from "../assets/logo_icon.svg";

const Navbar = () => {

  const navItems = (
    <>
      <li><a>Home</a></li>
      <li><a>Services</a></li>
      <li><a>Login</a></li>
    </>
  );

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="max-w-7xl mx-auto navbar">
        
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              ☰
            </div>
            <ul className="menu menu-sm dropdown-content mt-3 w-52 p-2 shadow bg-base-100 rounded-box">
              {navItems}
            </ul>
          </div>

          <a className="btn btn-ghost flex items-center gap-2">
            <img
              src={logo_icon}
              alt="Logo"
              className="h-10 w-10 bg-[#E5914E] p-2 rounded-full"
            />
            <p
              style={{ fontFamily: "Cormorant Garamond" }}
              className="text-xl font-extralight text-[#713856]"
            >
              Glow & Grace
            </p>
          </a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-inter text-sm font-medium hover:">
            {navItems}
          </ul>
        </div>

        <div className="navbar-end gap-4">
          <p>
              <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
          </p>
          <a className="btn bg-[#713856] text-white rounded-xl">
            Get Started
          </a>
        </div>

      </div>
    </div>
  );
};

export default Navbar;