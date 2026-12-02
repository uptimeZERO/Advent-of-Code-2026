import { useState, type ChangeEvent } from 'react'

type FileUploadProps = {
  onReadStart?: () => void
  onReadComplete?: () => void | Promise<void>
} & (
  | {
      readCharByChar?: false
      onLineRead: (line: string) => void
      onCharRead?: (char: string) => void
    }
  | {
      readCharByChar: true
      onCharRead: (char: string) => void
      onLineRead?: (line: string) => void
    }
)

export default function FileUpload({
  readCharByChar = false,
  onCharRead,
  onLineRead,
  onReadStart,
  onReadComplete,
}: FileUploadProps) {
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
      let count = 0
      const unit = readCharByChar ? 'character' : 'line'

      if (readCharByChar) {
        await file
          .stream()
          .pipeThrough(new TextDecoderStream())
          .pipeTo(
            new WritableStream<string>({
              write(chunk) {
                for (const char of chunk) {
                  onCharRead?.(char)
                  count++
                }
              },
            }),
          )
      } else {
        const text = await file.text()
        const lines = text.split(/\r\n|\n|\r/)

        if (lines.at(-1) === '') lines.pop()

        for (const line of lines) {
          onLineRead?.(line)
        }
        count = lines.length
      }

      await onReadComplete?.()
      setStatus(`Read ${count} ${unit}${count === 1 ? '' : 's'} from ${file.name}.`)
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
