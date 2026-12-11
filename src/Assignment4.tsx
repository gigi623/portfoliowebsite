import { Link } from 'react-router-dom'
import Sketch from './Sketch'

function Project4() {
  return (
    <div className="project-page project-four">
      <Link to="/" className="back-button">← Back</Link>

      <h1>Project 04</h1>

      <div className="project-content">
        <Sketch
          src="https://editor.p5js.org/fub121/full/78r4UOzDt"
          width={600}
          height={1200}
        />

        <div className="description">
          <h2>Description</h2>
          <p>A collaborative character design project that combines three individual coding styles into a single character. Our character, 2046, is a 46-year-old jester who constructed prosthetic legs from popsicle sticks after losing his legs in a train accident. Despite his responsibility to entertain others, his expression reveals his own unhappiness.

My contribution focused on designing and programming the character's lower body. Through the use of functions, we combined independently developed sections into a cohesive character with a shared visual identity and narrative.

Created in collaboration with Krishna and Bangcheng.</p>
        </div>
      </div>
    </div>
  )
}

export default Project4