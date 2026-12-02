export default function CardUsuario({ usuario }) {
  return (
    <div className="bg-white rounded p-6 shadow text-center">
      <img
        src={usuario.avatar_url}
        alt={usuario.login}
        className="mx-auto w-28 h-28 rounded-full mb-3"
      />
      <h2 className="text-2xl font-bold">{usuario.name || usuario.login}</h2>
      <p className="text-gray-500 mb-3">@{usuario.login}</p>
      <p className="mb-4">{usuario.bio || "Sem bio."}</p>

      <div className="flex justify-center gap-6 mb-4">
        <div>
          <p className="font-bold">{usuario.public_repos}</p>
          <p className="text-sm text-gray-500">repositórios</p>
        </div>
        <div>
          <p className="font-bold">{usuario.followers}</p>
          <p className="text-sm text-gray-500">seguidores</p>
        </div>
        <div>
          <p className="font-bold">{usuario.following}</p>
          <p className="text-sm text-gray-500">seguindo</p>
        </div>
      </div>

      <a
        href={usuario.html_url}
        target="_blank"
        rel="noreferrer"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
      >
        Ver perfil no GitHub
      </a>
    </div>
  );
}
