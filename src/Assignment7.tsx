import { Link } from 'react-router-dom'
import Sketch from './Sketch'

function Project7() {
  return (
    <div className="project-page project-seven">
      <Link to="/" className="back-button">← Back</Link>

      <h1>Project 07</h1>

      <div className="project-content">
        <Sketch
          src="https://editor.p5js.org/yagmi774/full/m49BWw8-0"
          width={900}
          height={700}
        />

        <div className="description">
          <h2>Description</h2>
          <p>An interactive data visualization based on my daily step count throughout September. Each segment of the spinning wheel represents a different day, allowing viewers to randomly discover a date and its corresponding step count.

Using arrays, loops, rotational animation, and conditional logic, I transformed personal activity data into a playful visual experience. The project also reflects on the limitations of numerical data in representing everyday life, as fluctuations in physical activity reveal patterns without necessarily explaining the experiences behind them.</p>
        </div>
      </div>
    </div>
  )
}

export default Project7