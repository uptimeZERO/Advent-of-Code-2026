import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import FileUpload from '../components/FileUpload'

const grid = new Map<number, Map<number, boolean>>()

export default function Day3() {
  const puzzleInput = useRef<string[]>([])
  const max = useRef<number>(0)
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
          max.current = puzzleInput.current.length
          parseGrid(puzzleInput.current)
          setPartOne(getSquares(max.current))
          setPartTwo(getSquares(max.current, true))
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

function getSquares(max: number, includeRotations: boolean = false): number {
  let squares = 0
  for (let y = 0; y < max - 1; y++) {
    for (let x = 0; x < max - 1; x++) {
      if (grid.get(y)?.get(x) ?? false) {
        for (let next = x + 1; next < max; next++) {
          if (
            (grid.get(y)?.get(next) ?? false) &&
            (grid.get(y + (next - x))?.get(x) ?? false) &&
            (grid.get(y + (next - x))?.get(next) ?? false)
          ) {
            squares++
          }
        }

        if (includeRotations) {
          for (let deltaY = 1; deltaY < (max + 1); deltaY++) {
            for (let deltaX = 1; deltaX < (max + 1); deltaX++) {
              if (
                (grid.get(y + deltaY)?.get(x + deltaX) ?? false) &&
                (grid.get(y + deltaX)?.get(x - deltaY) ?? false) &&
                (grid.get(y + (deltaX + deltaY))?.get(x + (deltaX - deltaY)) ?? false)
              ) {
                squares++
              }
            }
          }
        }
      }
    }
  }

  return squares
}
