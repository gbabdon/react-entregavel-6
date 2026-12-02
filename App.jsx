import { useState, useEffect } from "react";
import CardUsuario from "./CardUsuario";

export default function App() {
  const [busca, setBusca] = useState("");
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [naoEncontrado, setNaoEncontrado] = useState(""); // guarda o nome que não foi achado

  // Parte 1 - função assíncrona que busca na API do GitHub
  async function buscarUsuario(login) {
    setCarregando(true);
    setErro("");
    setNaoEncontrado("");
    setUsuario(null);

    try {
      const resposta = await fetch(
        "https://api.github.com/users/" + encodeURIComponent(login.trim())
      );

      // Parte 3 - 404 quer dizer que o usuário não existe
      if (resposta.status === 404) {
        setNaoEncontrado(login);
        return;
      }

      // o fetch não dá erro sozinho em 500, 403 etc, então checamos o ok
      if (!resposta.ok) {
        throw new Error("Erro HTTP " + resposta.status);
      }

      const dados = await resposta.json();
      setUsuario(dados);
    } catch (e) {
      setErro("Não foi possível buscar os dados. Verifique a internet e tente de novo.");
    } finally {
      setCarregando(false); // roda no sucesso e no erro
    }
  }

  // chama a função uma vez, quando a página abre
  useEffect(() => {
    buscarUsuario("octocat");
  }, []);

  // na busca pelo botão a chamada fica no submit, não no useEffect
  function enviar(e) {
    e.preventDefault();
    if (busca.trim() === "") return;
    buscarUsuario(busca);
  }

  function limpar() {
    setBusca("");
    setUsuario(null);
    setErro("");
    setNaoEncontrado("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-center mb-4">Buscador de Perfis do GitHub</h1>

        <form onSubmit={enviar} className="flex gap-2 mb-6">
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Ex: octocat"
            className="flex-1 border border-gray-300 rounded px-3 py-2"
          />
          <button
            type="submit"
            disabled={carregando}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 rounded"
          >
            Buscar
          </button>
        </form>

        {carregando && (
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-gray-600">Buscando...</p>
          </div>
        )}

        {erro && (
          <div className="bg-red-100 border border-red-400 text-red-700 rounded p-4 text-center">
            <p className="mb-3">{erro}</p>
            <button
              onClick={() => buscarUsuario(busca || "octocat")}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded"
            >
              Tentar de novo
            </button>
          </div>
        )}

        {naoEncontrado && (
          <div className="bg-white rounded p-6 shadow text-center">
            <p className="text-xl font-bold mb-2">Usuário não encontrado</p>
            <p className="text-gray-600 mb-4">
              Não achamos nenhum usuário chamado "{naoEncontrado}". Confira o nome e tente de novo.
            </p>
            <button
              onClick={limpar}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
            >
              Limpar
            </button>
          </div>
        )}

        {usuario && <CardUsuario usuario={usuario} />}
      </div>
    </div>
  );
}
