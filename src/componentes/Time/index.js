import hexToRgba from "hex-to-rgba";
import Colaborador from "../Colaborador";
import "./time.css";

const Time = ({ time, colaboradores, aoDeletar, mudarCor, favoritar, favoritos }) => {
  return (
    colaboradores.length > 0 && (
      <section
        className="time"
        style={{
          backgroundImage: "url(/imagens/fundo.png)",
          backgroundColor: hexToRgba(time.cor, 0.3),
        }}
      >
        <input type="color" className="input-cor" value={time.cor} onChange={e => mudarCor(e.target.value, time.id)}></input>
        <h3 style={{ borderColor: time.cor }}>{time.nome}</h3>
        <div className="colaboradores">
          {colaboradores.map((colaborador, indice) => {
            return (
              <Colaborador
                key={indice}
                colaborador={colaborador}
                corDeFundo={time.cor}
                aoDeletar={aoDeletar}
                favoritar={favoritar}
                favoritos={favoritos}
              />
            );
          })}
        </div>
      </section>
    )
  );
};

export default Time;
