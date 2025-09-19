import React from "react";

function Componente_navebar() {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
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
                d="M4 6h16M4 12h16M4 18h7"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a>Perfil</a>
            </li>
            <li>
              <a>Descubri</a>
            </li>
            <li>
              <a>Generos</a>
            </li>
            <li>
              <a>Comunidad</a>
            </li>

            <li>
              <a>Mapa WORLD MUSIC</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="navbar-center">
        <a className="btn btn-ghost text-xl">Music</a>
      </div>
      <div className="navbar-end">
        <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl text-xl bg-violet-700 hover:bg-violet-100 border-0">
          Log in
        </button>
      </div>
    </div>
  );
}

export default Componente_navebar;
