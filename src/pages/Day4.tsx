import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import FileUpload from '../components/FileUpload'

export default function Day4() {
  const puzzleInput = useRef<string[]>([])
  const max = useRef<number>(0)
  const [partOne, setPartOne] = useState<number | null>(null)
  const [partTwo, setPartTwo] = useState<number | null>(null)

  return (
    <>
      <p>
        <Link to="/">Back to home</Link>
      </p>
      <h1>Day 4</h1>
      <p>
        <a href="https://adventofcode.com/2026/day/4">View the Day 4 puzzle</a>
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

function getTotalInstructionLength(barcodes: string[]): number {
  let totalInstructionLength = 0
  for (let barcode of barcodes) {
    totalInstructionLength += getInstructionLength(barcode)
  }

  return totalInstructionLength
}

function getInstructionLength(barcode: string): number {
  let instructionLength = 0
  const barcodeChars = barcode.split('')
  if (barcodeChars.every((x) => x === barcodeChars[0])) {
    return 1
  }

  const tokens: string[] = []
  let tokenBuffer = ''
  let storeTokenBuffer = false
  for (let barcodeChar of barcodeChars) {
    if (barcodeChar !== '?') {
      storeTokenBuffer = true
    }
  }
}
