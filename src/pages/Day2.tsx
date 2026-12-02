import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import FileUpload from '../components/FileUpload'

type WaypointMap = Record<string, { nextWaypoint: string }>

const map: WaypointMap = {
  r: { nextWaypoint: 'o' },
  o: { nextWaypoint: 'y' },
  y: { nextWaypoint: 'g' },
  g: { nextWaypoint: 'b' },
  b: { nextWaypoint: 'v' },
  v: { nextWaypoint: 'r' },
}

export default function Day2() {
  const puzzleInput = useRef<string[]>([])
  const [partOne, setPartOne] = useState<number | null>(null)
  const [partTwo, setPartTwo] = useState<number | null>(null)

  return (
    <>
      <p>
        <Link to="/">Back to home</Link>
      </p>
      <h1>Day 2</h1>
      <p>
        <a href="https://adventofcode.com/2026/day/2">View the Day 2 puzzle</a>
      </p>
      <FileUpload
        readCharByChar
        onReadStart={() => {
          puzzleInput.current = []
        }}
        onCharRead={(char) => {
          puzzleInput.current.push(char)
        }}
        onReadComplete={() => {
          setPartOne(dayTwo(puzzleInput.current))
          setPartTwo(dayTwo(rearrangeToMaximiseDistance(puzzleInput.current)))
        }}
      />
      <br />
      <p>Part one: {partOne ?? 'Awaiting puzzle input'}</p>
      <p>Part two: {partTwo ?? 'Awaiting puzzle input'}</p>
    </>
  )
}

function dayTwo(puzzleInput: string[]): number {
  let distance = 0
  let currentWaypoint = 'r'
  for (let waypoint of puzzleInput) {
    distance += getNextWaypointDistance(currentWaypoint, waypoint)
    currentWaypoint = waypoint
  }

  return distance
}

function rearrangeToMaximiseDistance(puzzleInput: string[]): string[] {
  let rearrangedWaypoints: string[] = []
  if (puzzleInput.includes('r')) {
    rearrangedWaypoints = [...rearrangedWaypoints, ...puzzleInput.filter((x) => x === 'r')]
  }
  if (puzzleInput.includes('v')) {
    rearrangedWaypoints = [...rearrangedWaypoints, ...puzzleInput.filter((x) => x === 'v')]
  }
  if (puzzleInput.includes('b')) {
    rearrangedWaypoints = [...rearrangedWaypoints, ...puzzleInput.filter((x) => x === 'b')]
  }
  if (puzzleInput.includes('g')) {
    rearrangedWaypoints = [...rearrangedWaypoints, ...puzzleInput.filter((x) => x === 'g')]
  }
  if (puzzleInput.includes('y')) {
    rearrangedWaypoints = [...rearrangedWaypoints, ...puzzleInput.filter((x) => x === 'y')]
  }
  if (puzzleInput.includes('o')) {
    rearrangedWaypoints = [...rearrangedWaypoints, ...puzzleInput.filter((x) => x === 'o')]
  }

  return rearrangedWaypoints
}

function getNextWaypointDistance(currentWaypoint: string, nextWaypoint: string) {
  let distance = 0
  let waypoint = currentWaypoint
  while (waypoint !== nextWaypoint || distance == 0) {
    waypoint = map[waypoint].nextWaypoint
    distance++
  }

  return distance
}
