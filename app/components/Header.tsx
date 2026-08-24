"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCodepen } from "@fortawesome/free-brands-svg-icons";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-[#EC7000]">
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Panel de Administración</span>

            <FontAwesomeIcon
              icon={faCodepen}
              className="h-10 w-10 text-white"
            />
          </Link>
        </div>

        {/* Menú */}
        <div className="hidden lg:flex lg:gap-x-12">
          <Link
            href="/"
            className="text-sm/6 font-semibold text-white hover:text-orange-100"
          >
            Inicio
          </Link>

          <Link
            href="/dashboard"
            className="text-sm/6 font-semibold text-white hover:text-orange-100"
          >
            Dashboard
          </Link>

          <Link
            href="/dashboard/profile"
            className="text-sm/6 font-semibold text-white hover:text-orange-100"
          >
            Perfil
          </Link>

          <Link
            href="/dashboard/projects"
            className="text-sm/6 font-semibold text-white hover:text-orange-100"
          >
            Proyectos
          </Link>

          <Link
            href="/dashboard/tasks"
            className="text-sm/6 font-semibold text-white hover:text-orange-100"
          >
            Tareas
          </Link>

          <Link
            href="/dashboard/users"
            className="text-sm/6 font-semibold text-white hover:text-orange-100"
          >
            Usuarios
          </Link>
        </div>

        {/* Cerrar sesión */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link
            href="/login"
            className="flex items-center gap-2 text-sm/6 font-semibold text-white hover:text-orange-100"
          >
            <span>Cerrar sesión</span>

            <FontAwesomeIcon
              icon={faRightFromBracket}
              className="h-4 w-4"
            />
          </Link>
        </div>

        {/* Menú móvil */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
          >
            <span className="sr-only">Abrir menú principal</span>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="size-6"
              aria-hidden="true"
            >
              <path
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}