import { useState, type ChangeEvent } from 'react'

type FileUploadProps = {
  onLineRead: (line: string) => void
  onReadStart?: () => void
  onReadComplete?: () => void | Promise<void>
}

export default function FileUpload({ onLineRead, onReadStart, onReadComplete }: FileUploadProps) {
  const [isReading, setIsReading] = useState(false)
  const [status, setStatus] = useState('')

  async function handleChange({ currentTarget }: ChangeEvent<HTMLInputElement>) {
    const file = currentTarget.files?.[0]
    if (!file) return

    currentTarget.value = ''
    setIsReading(true)
    setStatus(`Reading ${file.name}…`)

    try {
      onReadStart?.()
      const text = await file.text()
      const lines = text.split(/\r\n|\n|\r/)

      if (lines.at(-1) === '') lines.pop()

      for (const line of lines) {
        onLineRead(line)
      }

      await onReadComplete?.()
      setStatus(`Read ${lines.length} ${lines.length === 1 ? 'line' : 'lines'} from ${file.name}.`)
    } catch {
      setStatus(`Could not process ${file.name}.`)
    } finally {
      setIsReading(false)
    }
  }

  return (
    <div>
      <label>
        Input file <input type="file" onChange={handleChange} disabled={isReading} />
      </label>
      <p role="status">{status}</p>
    </div>
  )
}
