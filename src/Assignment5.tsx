import { Link } from 'react-router-dom'
import Sketch from './Sketch'

function Project5() {
  return (
    <div className="project-page project-five">
      <Link to="/" className="back-button">← Back</Link>

      <h1>Project 05</h1>

      <div className="project-content">
        <Sketch
          src="https://editor.p5js.org/yagmi774/full/YDjQU5v5i"
          width={600}
          height={600}
        />

        <div className="description">
          <h2>Description</h2>
          <p>A geometric optical illusion that creates the appearance of squares weaving over and under one another on a two-dimensional surface. Using nested loops, overlapping shapes, and gradual variations in shades of pink, I constructed a repeating pattern that creates an illusion of depth. The development process involved experimenting with spacing, layering, and positioning to achieve a convincing sense of interconnection between the geometric elements.</p>
        </div>
      </div>
    </div>
  )
}

export default Project5