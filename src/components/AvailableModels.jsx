import ha1 from '../assets/homem-aranha1.jpeg';
import ha2 from '../assets/homem-aranha2.jpeg';

import bluey1 from '../assets/bluey1.jpeg';
import bluey2 from '../assets/bluey2.jpeg';

import maes1 from '../assets/maes1.jpeg';
import maes2 from '../assets/maes2.jpeg';
import maes3 from '../assets/maes3.jpeg';

import capivara1 from '../assets/capivara1.jpeg';

import aniversario1 from '../assets/aniversario1.jpeg';
import aniversario2 from '../assets/aniversario2.jpeg';
import aniversario3 from '../assets/aniversario3.jpeg';

import vintage1 from '../assets/vintage1.jpeg';
import vintage2 from '../assets/vintage2.jpeg';
import vintage3 from '../assets/vintage3.jpeg';

import futebol1 from '../assets/futebol1.jpeg';
import futebol2 from '../assets/futebol2.jpeg';
import futebol3 from '../assets/futebol3.jpeg';

import namorados1 from '../assets/namorados1.jpeg';
import namorados2 from '../assets/namorados2.jpeg';

import patrulhacan1 from '../assets/patrulhacan1.jpeg';
import patrulhacan2 from '../assets/patrulhacan2.jpeg';
import patrulhacan3 from '../assets/patrulhacan3.jpeg';
import patrulhacan4 from '../assets/patrulhacan4.jpeg';
import patrulhacan5 from '../assets/patrulhacan5.jpeg';
import patrulhacan6 from '../assets/patrulhacan6.jpeg';

import stitch1 from '../assets/stitch1.jpeg';
import stitch2 from '../assets/stitch2.jpeg';
import stitch3 from '../assets/stitch3.jpeg';

export default function AvaliableModels({ tema, selecionados, setSelecionados }) {

  const modelos = {
    "Homem-Aranha": [ha1, ha2],
    Bluey: [bluey1, bluey2],
    "Dia das Mães": [maes1, maes2, maes3],
    Capivara: [capivara1],
    "Aniversário": [aniversario1, aniversario2, aniversario3],
    Futebol: [futebol1, futebol2, futebol3],
    "Dia dos Namorados": [namorados1, namorados2],
    Stitch: [stitch1, stitch2, stitch3],
    "Patrulha Canina": [
      patrulhacan1, patrulhacan2, patrulhacan3,
      patrulhacan4, patrulhacan5, patrulhacan6
    ],
    Vintage: [vintage1, vintage2, vintage3]
  };

  const imagens = modelos[tema] || [];

  const toggleSelecionado = (i) => {
    const modeloSelecionado = `${tema} ${i + 1}`;

    setSelecionados((prev) =>
      prev.includes(modeloSelecionado)
        ? prev.filter((m) => m !== modeloSelecionado)
        : [...prev, modeloSelecionado]
    );
  };

  return (
    <div className="w-full flex justify-center">
    
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-4xl">
      {imagens.map((img, i) => {
        const modeloSelecionado = `${tema} ${i + 1}`;
        const estaSelecionado = selecionados.includes(modeloSelecionado);

        return (
          <div key={i} className="group cursor-pointer flex flex-col items-center">

            <div
              onClick={() => toggleSelecionado(i)}
              className={`relative overflow-hidden rounded-2xl shadow-md transition ${
                estaSelecionado ? "ring-4 ring-green-500" : ""
              }`}
            >
              <img
                src={img}
                alt={`${tema} modelo ${i + 1}`}
                className="h-40 w-40 object-cover group-hover:scale-110 transition duration-300"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition"></div>
            </div>

            <p className="text-center mt-2 text-sm font-medium">
              Modelo {i + 1}
            </p>

          </div>
        );
      })}
    </div>

  </div>
);
}