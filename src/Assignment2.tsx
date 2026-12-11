import { Link } from 'react-router-dom'
import Sketch from './Sketch'

function Project2() {
  return (
    <div className="project-page project-two">
      <Link to="/" className="back-button">← Back</Link>

      <h1>Project 02</h1>

      <div className="project-content">
        <Sketch
          src="https://editor.p5js.org/yagmi774/full/OWMCcFOUs"
          width={600}
          height={600}
        />

        <div className="description">
          <h2>Description</h2>
          <p>An interactive portrait that explores how facial expressions can be manipulated through mouse movement. Individual features, including the eyes, eyebrows, nose, and tongue, respond differently to the position of the cursor, while the shape of the head continuously transforms. Through exaggeration and distortion, this project explores how changes in proportion and positioning can alter the expression and perceived personality of a single face.</p>
        </div>
      </div>
    </div>
  )
}

export default Project2