import React, { useState } from 'react'

const App = () => {
  const [marks, setmarks] = useState([89, 65, 45, 33, 30, 78])

  function grace() {

    let newMarks = marks.map(function (elem) {
      if (elem < 34) return elem + 5;
      else return elem
    })
    console.log(newMarks);
    setmarks(newMarks);

  }
  return (
    <div>
      {marks.map(function (elem, idx) {
        return <h1 key={idx}>Student at {idx + 1} obtain {elem} marks ({elem > 34 ? "Pass" : "Fail"})</h1>
      })}
      <button onClick={grace}>Grace With 5</button>
    </div>
  )
}

export default App