import { Link } from 'react-router-dom'
import Sketch from './Sketch'

function Project1() {
  return (
    <div className="project-page project-one">
      <Link to="/" className="back-button">← Back</Link>

      <h1>Project 01</h1>

      <div className="project-content">
        <Sketch
          src="https://editor.p5js.org/yagmi774/full/5t2AZ1ZF1"
          width={500}
          height={500}
        />

        <div className="description">
          <h2>Description</h2>
          <p>A digital reconstruction of my childhood bedroom based on the colors, patterns, and objects I remember most vividly. Using p5.js, I translated familiar furniture and decorative elements into geometric shapes, combining a blue color palette with repetitive patterns. Rather than creating an exact replica of the room, I focused on preserving its atmosphere through a simplified visual representation of my memory.</p>
        </div>
      </div>
    </div>
  )
}

export default Project1