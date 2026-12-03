import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import FileUpload from '../components/FileUpload'

const grid = new Map<number, Map<number, boolean>>()

export default function Day3() {
  const puzzleInput = useRef<string[]>([])
  const maxX = useRef<number>(0)
  const maxY = useRef<number>(0)
  const [partOne, setPartOne] = useState<number | null>(null)
  const [partTwo, setPartTwo] = useState<number | null>(null)

  return (
    <>
      <p>
        <Link to="/">Back to home</Link>
      </p>
      <h1>Day 3</h1>
      <p>
        <a href="https://adventofcode.com/2026/day/3">View the Day 3 puzzle</a>
      </p>
      <FileUpload
        onReadStart={() => {
          puzzleInput.current = []
        }}
        onLineRead={(line) => {
          puzzleInput.current.push(line)
        }}
        onReadComplete={() => {
          maxX.current = puzzleInput.current[0].length
          maxY.current = puzzleInput.current.length
          parseGrid(puzzleInput.current)

          setPartOne(getSquares(maxX.current, maxY.current))
          setPartTwo(getSquares(maxX.current, maxY.current))
        }}
      />
      <br />
      <p>Part one: {partOne ?? 'Awaiting puzzle input'}</p>
      <p>Part two: {partTwo ?? 'Awaiting puzzle input'}</p>
    </>
  )
}

function parseGrid(puzzleInput: string[]) {
  for (let i = 0; i < puzzleInput.length; i++) {
    const plots = puzzleInput[i].split('')
    const row = new Map<number, boolean>()
    for (let j = 0; j < plots.length; j++) {
      row.set(j, plots[j] === '#')
    }

    grid.set(i, row)
  }
}

function getSquares(maxX: number, maxY: number): number {
  let squares = 0
  for (let i = 0; i < maxY; i++) {
    for (let j = 0; j < maxX; j++) {
      if (grid.get(i)?.get(j) ?? false) {
        for (let k = j + 1; k < maxX; k++) {
          if (
            (grid.get(i)?.get(k) ?? false) &&
            (grid.get(k)?.get(j) ?? false) &&
            (grid.get(k)?.get(k) ?? false)
          ) {
            squares++
          }
        }
      }
    }
  }

  return squares
}
