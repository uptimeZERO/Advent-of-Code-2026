import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import FileUpload from '../components/FileUpload'

export default function Day4() {
  const puzzleInput = useRef<string[]>([])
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
          setPartOne(getTotalInstructionLength(puzzleInput.current))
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
    const instructionLength = getInstructionLength(barcode)
    console.log(`${instructionLength} instructions for ${barcode}`)
    totalInstructionLength += instructionLength
  }

  return totalInstructionLength
}

function getInstructionLength(barcode: string): number {
  const barcodeChars = barcode.split('')
  const rotatedBarcode = rotateUntilNotWildcard(barcodeChars)
  let instructionSet = 1
  for (instructionSet; instructionSet < rotatedBarcode.length; instructionSet++) {
    let patternToMatch = rotatedBarcode.slice(0, instructionSet)
    const chunks = rotatedBarcode.match(new RegExp(`.{1,${instructionSet}}`, 'g')) || []
    if (patternMatchesChunks(patternToMatch, chunks)) {
      console.log(`${instructionSet} using pattern ${patternToMatch} for ${rotatedBarcode}`)
      return instructionSet
    }
  }

  return instructionSet
}

function patternMatchesChunks(pattern: string, chunks: string[]): boolean {
  let match = true
  for (let chunk of chunks) {
    for (let i = 0; i < pattern.length; i++) {
      if (chunk.length < pattern.length) {
        chunk = `${chunk}${'?'.repeat(pattern.length - chunk.length)}`
      }

      if (pattern[i] === '?' && chunk[i] !== '?') {
        const patternChars = pattern.split('')
        patternChars[i] = chunk[i]
        pattern = patternChars.join('')
      }

      if (chunk[i] === '?' && pattern[i] !== '?') {
        const chunkChars = chunk.split('')
        chunkChars[i] = pattern[i]
        chunk = chunkChars.join('')
      }

      if (pattern[i] !== chunk[i]) {
        return false
      }
    }
  }

  return match
}

function rotateUntilNotWildcard(barcodeChars: string[]): string {
  if (barcodeChars[0] !== '?') return barcodeChars.join('')

  const index = barcodeChars.findIndex((x) => x !== '?')

  if (index <= 0) return [...barcodeChars].join('')

  return [...barcodeChars.slice(index), ...barcodeChars.slice(0, index)].join('')
}
