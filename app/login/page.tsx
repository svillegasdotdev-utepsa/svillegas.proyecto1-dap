"use client";

import Link from "next/link";

export default function Login() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#F7F7FF] px-6 py-12">
      <div className="flex w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Formulario */}
        <div className="flex w-full flex-col justify-center px-8 py-12 sm:px-12 lg:w-1/2">

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#EC7000]">
              TaskFlow
            </p>

            <h1 className="text-3xl font-bold text-[#0A0903]">
              Inicio de sesión
            </h1>

            <p className="mt-2 text-sm text-[#556F7A]">
              Ingresa a tu cuenta para continuar.
            </p>
          </div>

          <form className="flex flex-col gap-5">

            {/* Usuario */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="usuario"
                className="text-sm font-semibold text-[#0A0903]"
              >
                Usuario
              </label>

              <input
                id="usuario"
                type="text"
                placeholder="Ingresa tu usuario"
                className="w-full rounded-lg border border-[#798086] bg-white px-4 py-3 text-[#0A0903] outline-none transition focus:border-[#EC7000] focus:ring-2 focus:ring-[#EC7000]/20"
              />
            </div>

            {/* Contraseña */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="text-sm font-semibold text-[#0A0903]"
              >
                Contraseña
              </label>

              <input
                id="password"
                type="password"
                placeholder="Ingresa tu contraseña"
                className="w-full rounded-lg border border-[#798086] bg-white px-4 py-3 text-[#0A0903] outline-none transition focus:border-[#EC7000] focus:ring-2 focus:ring-[#EC7000]/20"
              />
            </div>

            {/* Botón */}
            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-[#EC7000] px-4 py-3 font-semibold text-white transition hover:bg-[#0A0903] focus:outline-none focus:ring-2 focus:ring-[#EC7000] focus:ring-offset-2"
            >
              Ingresar
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#556F7A]">
            ¿No tienes una cuenta?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#EC7000] hover:underline"
            >
              Registrarse
            </Link>
          </p>
        </div>

        {/* Panel derecho */}
        <div className="hidden w-1/2 flex-col items-center justify-center bg-[#EC7000] px-10 text-center lg:flex">

          <div className="max-w-sm">
            <h2 className="text-4xl font-bold text-white">
              TaskFlow
            </h2>

            <p className="mt-4 text-lg text-white/90">
              Gestiona tus proyectos y tareas de manera sencilla y organizada.
            </p>

            <div className="mt-8 h-1 w-16 rounded-full bg-[#0A0903] mx-auto" />
          </div>

        </div>
      </div>
    </main>
  );
}