import { useRef } from 'react'
import { Link } from 'react-router-dom'
import FileUpload from '../components/FileUpload'

export default function Day1() {
  const puzzleLines = useRef<string[]>([])

  return (
    <>
      <p>
        <Link to="/">Back to home</Link>
      </p>
      <h1>Day 1</h1>
      <p>
        <a href="https://adventofcode.com/2026/day/1">View the Day 1 puzzle</a>
      </p>
      <FileUpload
        onReadStart={() => {
          puzzleLines.current = []
        }}
        onLineRead={(line) => {
          puzzleLines.current.push(line)
        }}
      />
    </>
  )
}
