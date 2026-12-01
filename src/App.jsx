import { useState } from 'react'
import './App.css'
import Inventory from './Inventory.jsx'
import Admin from './Admin.jsx'
import Controls from './Controls.jsx'

function App() {
  const [bananas, setBananas] = useState({
    name: 'Bananas',
    value: 18,
    minimum: 6,
  })

  const [water, setWater] = useState({
    name: 'Water',
    value: 2,
    minimum: 1,
  })

  const [sugar, setSugar] = useState({
    name: 'Sugar',
    value: 2,
    minimum: 1,
  })

  const [emptyGlasses, setEmptyGlasses] = useState({
    name: 'Empty Glasses',
    value: 20,
    minimum: 8,
  })

  const [price] = useState(2)
  const [fullGlasses, setFullGlasses] = useState(0)
  const [income, setIncome] = useState(0)

  function makeBananaade() {
  if (
    bananas.value >= 6 &&
    water.value >= 1 &&
    sugar.value >= 1 &&
    emptyGlasses.value >= 8
  ) {
    setBananas({
      ...bananas,
      value: bananas.value - 6,
    })

    setWater({
      ...water,
      value: water.value - 1,
    })

    setSugar({
      ...sugar,
      value: sugar.value - 1,
    })

    setEmptyGlasses({
      ...emptyGlasses,
      value: emptyGlasses.value - 8,
    })

    setFullGlasses(fullGlasses + 8)
  }
}

  function sellBananaade() {
  if (fullGlasses >= 1) {
    setFullGlasses(fullGlasses - 1)
    setIncome(income + price)
  } else if (
    bananas.value >= 6 &&
    water.value >= 1 &&
    sugar.value >= 1 &&
    emptyGlasses.value >= 8
  ) {
    setBananas({
      ...bananas,
      value: bananas.value - 6,
    })

    setWater({
      ...water,
      value: water.value - 1,
    })

    setSugar({
      ...sugar,
      value: sugar.value - 1,
    })

    setEmptyGlasses({
      ...emptyGlasses,
      value: emptyGlasses.value - 8,
    })

    /*
      A new batch makes 8 glasses, but one is sold immediately,
      so 7 glasses remain.
    */
    setFullGlasses(7)
    setIncome(income + price)
  }
}

  return (
    <>
      <h1>Bananaade</h1>

      <Inventory
        bananas={bananas}
        water={water}
        sugar={sugar}
        emptyGlasses={emptyGlasses}
      />

      <Admin
        price={price}
        fullGlasses={fullGlasses}
        income={income}
      />

      <Controls
        make={makeBananaade}
        sell={sellBananaade}
      />
    </>
  )
}

export default App
