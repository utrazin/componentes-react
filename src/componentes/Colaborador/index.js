import { AiFillCloseCircle, AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import "./colaborador.css";

const Colaborador = ({
  colaborador,
  corDeFundo,
  aoDeletar,
  favoritar,
  favoritos = false,
}) => {
  const propsFavorito = {
    size: 25,
    onClick: aoFavoritar,
  };

  function aoFavoritar() {
    favoritar(colaborador.id);
  }

  return (
    <div className="colaborador">
      {!favoritos && (
        <AiFillCloseCircle
          size={22.5}
          className="deletar"
          onClick={() => aoDeletar(colaborador.id)}
        />
      )}
      <div className="cabecalho" style={{ backgroundColor: corDeFundo }}>
        <img src={colaborador.imagem} alt={colaborador.nome} />
      </div>
      <div className="rodape">
        <h4>{colaborador.nome}</h4>
        <h5>{colaborador.cargo}</h5>
        <div className="favoritar">
          {colaborador.favorito ? (
            <AiFillHeart {...propsFavorito} color="#ff0000" />
          ) : (
            <AiOutlineHeart {...propsFavorito} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Colaborador;
