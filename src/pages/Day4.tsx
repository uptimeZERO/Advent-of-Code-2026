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
  if (
    barcodeChars.every((x) => x === barcodeChars[0]) ||
    [...new Set(barcodeChars.filter((x) => x !== '?'))].length === 1
  ) {
    return 1
  }

  const rotatedBarcode = rotateUntilNotWildcard(barcodeChars)
  let failed = false
  const indexOfNextNotWildcard = rotatedBarcode
    .split('')
    .slice(1)
    .findIndex((x) => x !== '?')
  for (
    let i = indexOfNextNotWildcard <= 0 ? 2 : indexOfNextNotWildcard + 2;
    i < rotatedBarcode.length;
    i++
  ) {
    const patternRegex = getPatternRegex(rotatedBarcode.slice(0, i))
    const chunks = rotatedBarcode.match(new RegExp(`.{1,${i}}`, 'g')) || []
    for (let chunk of chunks) {
      if (chunk.length < i) {
        chunk = `${chunk}${'?'.repeat(i - chunk.length)}`
      }
      if (!patternRegex.test(chunk)) {
        failed = true
        break
      }
    }

    if (failed) {
      failed = false
      continue
    }

    if (!failed) {
      console.log(
        `${rotatedBarcode} longest ${Math.max(...rotatedBarcode.split('?').map((x) => x.length))}`,
      )
      return i
    }
  }

  return barcodeChars.length
}

function rotateUntilNotWildcard(barcodeChars: string[]): string {
  if (barcodeChars[0] !== '?') return barcodeChars.join('')

  const index = barcodeChars.findIndex((x) => x !== '?')

  if (index <= 0) return [...barcodeChars].join('')

  return [...barcodeChars.slice(index), ...barcodeChars.slice(0, index)].join('')
}

function getPatternRegex(pattern: string): RegExp {
  const patternChars = pattern.split('')
  let regex = ``
  for (let patternChar of patternChars) {
    const patternCharRegex = patternChar === '?' ? '.' : `[${patternChar}?]{1}`
    regex = `${regex}${patternCharRegex}`
  }

  return new RegExp(regex)
}
