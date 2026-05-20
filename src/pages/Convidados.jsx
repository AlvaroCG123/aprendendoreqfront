import axios from 'axios'
import { useEffect, useState } from 'react'

const Convidados = () => {
    const [convidados, setConvidados] = useState([])

  useEffect(() => {
    const rquisicaoApi = async () => {
      const respostaApi = await axios.get("http://localhost:3000/convidado/listar")
      setConvidados(respostaApi.data)
    }

    rquisicaoApi()

  }, []
  )

  return (
    <>
      <h1>Convidados</h1>
      <ul>
        {convidados.map((convidado) => (
          <li key={convidado.id}>
            <strong>{convidado.nome}</strong>
            <div>{convidado.email}</div>
            <div> {convidado.cargo}</div>
            <br />
          </li>
        ))}

      </ul>
    </>
  )
}

export default Convidados