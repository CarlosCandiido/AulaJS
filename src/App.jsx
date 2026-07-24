import './App.css'
import Card from './components/Card'
import Section from './components/Section'
import { cursos } from "./API/cursos"

function btnComprar(curso) {
  confirm(`Deseja comprar o curso de ${curso}?`)
}

function App() {
  console.log("Executado a partir da lógica do componente")
  return (
    <>
      <Section titulo="Cursos Disponíveis">
        {cursos.map((curso, index) => (
          <Card 
          key={index}
          titulo={curso.curso} 
          desc="Comprar" 
          professor={curso.professor || undefined} 
          onclick={() => btnComprar(curso.curso)} />
        ))}
      </Section>
    </>
  )
}

export default App
