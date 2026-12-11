import { Link } from 'react-router-dom'
import Sketch from './Sketch'

function Project3() {
  return (
    <div className="project-page project-three">
      <Link to="/" className="back-button">← Back</Link>

      <h1>Project 03</h1>

      <div className="project-content">
        <Sketch
          src="https://editor.p5js.org/yagmi774/full/4-RxI1Htf"
          width={600}
          height={600}
        />

        <div className="description">
          <h2>Description</h2>
          <p>An experimental clock that represents time through three cocktail glasses instead of numerical displays. Each glass gradually fills according to the passing hours, minutes, or seconds. A window in the background provides additional visual indications of time through changing sky colors, moving clouds, and emerging stars.

Using mapping, color interpolation, and time-based animation, I explored alternative ways of visualizing the passage of time through gradual environmental changes.</p>
        </div>
      </div>
    </div>
  )
}

export default Project3