import borda from "../assets/borda.jpg";
import Catalog from "../components/Catalog";

export default function HomeScreen() {
  return (
    <div
      className="w-full min-h-screen flex items-center justify-center p-4 md:p-8 bg-blue-200"
      // style={{
      //   backgroundImage: `url(${borda})`,
      //   backgroundSize: "cover",
      //   backgroundRepeat: "repeat",
      //   backgroundPosition: "center",
      // }}
    >
      {/* CONTAINER PREMIUM */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl border border-gray-200 px-4 md:px-10 py-10">

        <header className="text-center mb-10">
          <h1 className="text-5xl md:text-7xl font-sacramento text-pink-600">
            Ateliê Lud Art
          </h1>
          <p className="text-gray-600 mt-2 text-2xl font-sueellenfrancisco">
            Papelaria Criativa 💗
          </p>
        </header>

        <Catalog />

      </div>
    </div>
  );
}