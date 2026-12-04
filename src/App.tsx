import { Link, Route, Routes } from 'react-router-dom'
import Day1 from './pages/Day1'
import Day2 from './pages/Day2'
import Day3 from './pages/Day3'
import Day4 from './pages/Day4'

export default function App() {
  return (
    <main>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>Advent of Code 2026</h1>
              <p>
                <Link to="/day/1">Day 1</Link>
              </p>
              <p>
                <Link to="/day/2">Day 2</Link>
              </p>
              <p>
                <Link to="/day/3">Day 3</Link>
              </p>
              <p>
                <Link to="/day/4">Day 4</Link>
              </p>
              <a href="https://adventofcode.com/2026">View the puzzles</a>
            </>
          }
        />
        <Route path="/day/1" element={<Day1 />} />
        <Route path="/day/2" element={<Day2 />} />
        <Route path="/day/3" element={<Day3 />} />
        <Route path="/day/4" element={<Day4 />} />
      </Routes>
    </main>
  )
}
