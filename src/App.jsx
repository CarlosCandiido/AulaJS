import './App.css'
import Card from './components/Card'

function btnComprar () {
  confirm("Deseja comprar esse curso?")
}

function btnInserir () {
  confirm("Deseja inserir esse curso no carrinho?")
}

function App() {
  console.log("Executado a partir da lógica do componente")
  return (
    <>
      <Card rosa titulo="Desenvolvimento Fullstack" professor="Nayara" desc="Comprar" onclick={btnComprar}/>
      <Card titulo="Marketing Digital" desc="Inserir" onclick={btnInserir}/>
      <Card titulo="DevOps" desc="Adicionar ao carrinho"/>
      <Card titulo="PowerBI" desc="Comprar"/>
    </>
  )
}

export default App
