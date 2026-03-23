import { useRef, useState } from "react";
import AvaliableModels from "./AvailableModels";

export default function Catalog() {
  const temas = [
    "Homem-Aranha", "Bluey", "Dia das Mães", "Capivara",
    "Futebol", "Aniversário", "Dia dos Namorados",
    "Patrulha Canina", "Stitch", "Vintage"
  ];

  const temaRefs = useRef([]);
  temaRefs.current = [];

  const addToRefs = (el) => {
    if (el && !temaRefs.current.includes(el)) {
      temaRefs.current.push(el);
    }
  };

  const scrollToTema = (index) => {
    temaRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const [selecionados, setSelecionados] = useState([]);

  const gerarLinkWhatsApp = () => {
    if (selecionados.length === 0) return;

    const mensagem = `Olá! Gostaria de encomendar os seguintes modelos: ${selecionados.join(", ")}`;
    const telefone = "5581989839810";

    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="flex flex-col items-center py-10">

      {/* Título */}
      <h1 className="uppercase text-5xl md:text-7xl font-sueellenfrancisco">
        Catálogo
      </h1>

      <h2 className="text-4xl text-pink-600 mt-2 font-sueellenfrancisco">
        Festa na Caixa
      </h2>

      {/* Menu */}
      <div className="mt-6 w-full max-w-5xl flex flex-wrap justify-center gap-3">
        {temas.map((tema, index) => (
          <button
            key={index}
            onClick={() => scrollToTema(index)}
            className={`font-sueellenfrancisco text-2xl px-4 py-2 rounded-full shadow hover:scale-105 transition ${
              index % 2 === 0 ? "bg-pink-200" : "bg-blue-200"
            }`}
          >
            {tema}
          </button>
        ))}
      </div>

      {/* Texto */}
      <p className="mt-8 text-gray-700 text-center max-w-xl">
        Escolha seus modelos favoritos e envie direto para o WhatsApp ✨
      </p>

      {/* Lista */}
      <div className="mt-12 w-full max-w-5xl flex flex-col gap-16">
        {temas.map((tema, index) => (
          <div
            key={index}
            ref={addToRefs}
            className={`flex flex-col items-center rounded-xl p-6 shadow-md transition-transform hover:scale-105 ${
              index % 2 === 0 ? "bg-pink-200" : "bg-blue-200"
            }`}
          >
            <h3 className="text-3xl md:text-4xl font-sueellenfrancisco mb-6 text-center">
              {tema}
            </h3>

            <AvaliableModels
              tema={tema}
              selecionados={selecionados}
              setSelecionados={setSelecionados}
            />
          </div>
        ))}
      </div>

      {/* Botão flutuante */}
      <button
        onClick={gerarLinkWhatsApp}
        className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-4 rounded-full shadow-lg text-lg hover:scale-110 transition disabled:opacity-50"
        disabled={selecionados.length === 0}
      >
        Pedir no WhatsApp
      </button>

    </div>
  );
}