import { useRef } from 'react'
import { Link } from 'react-router-dom'
import FileUpload from '../components/FileUpload'

type identifierOccurrence = {
  identifier: string
  occurrence: number
}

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
        onReadComplete={() => {
          alert(
            `Part one: ${dayOne(puzzleLines.current)}, Part two: ${dayOne(puzzleLines.current, false)}`,
          )
        }}
      />
    </>
  )
}

function dayOne(puzzleInput: string[], mostOccurring: boolean = true): number {
  const occurrences: identifierOccurrence[] = []
  for (let input of puzzleInput) {
    const occurrence = occurrences.find((x) => x.identifier === input)
    if (occurrence) {
      occurrence.occurrence++
      continue
    }

    occurrences.push({ identifier: input, occurrence: 1 })
  }

  if (mostOccurring) {
    occurrences.sort((a, b) => b.occurrence - a.occurrence)
  } else {
    occurrences.sort((a, b) => a.occurrence - b.occurrence)
  }

  return (
    Number(occurrences[0].identifier) *
    Number(occurrences[1].identifier) *
    Number(occurrences[2].identifier)
  )
}
