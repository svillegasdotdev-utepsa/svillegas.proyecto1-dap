import Image from "next/image";

export default function Register() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>
          <div>
            <form action="">.
            //entradas del ususario 
            <input type="text" placeholder="Nombre" />
            <input type="password" placeholder="Apellido" />
            <input type="password" placeholder="Correo" />
            <input type="password" placeholder="Contraseña" />
            <input type="password" placeholder="Apellido" />
            <input type="password" placeholder="Apellido" />
            //boton de inicio de sesion
            <button>Ingresar</button>
            </form>
          </div>
          <div>
            <h1>Este es el login de la pagina</h1>
          </div>
        </div>
        
      </main>
    </div>
  );
}
