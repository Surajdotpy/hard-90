import Nav from "./components/Nav.jsx"
import { Hero } from "./components/hero.jsx"
import Card from "./components/card/Card.jsx"
import Counter from "./components/counter/Counter.jsx"

export default function App() {
  return (
    <div >
      <Nav />
      <Hero />
      <div className="flex justify-center ">
      <Card name="Arrav" company="@Google" />
      <Card name="Vinay" company="@Microsoft" />
      <Card name="rohan" company="@Nvidia"/>
      <Card name="john" company="@Tesla"/>
      </div>

      <Counter />
    
    </div>
  )
}
