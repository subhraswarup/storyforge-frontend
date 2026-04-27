import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { copyToClipboard } from '../../utils/copyToClipboard.js'
import toast from 'react-hot-toast'

export default function CopyButton({ text, label = 'Copy', size = 'sm' }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await copyToClipboard(text)
      setCopied(true)
      toast.success('Copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy')
    }
  }

  const iconSize = size === 'sm' ? 14 : 16

  return (
    <button
      onClick={handleCopy}
      className="btn-icon"
      title={label}
      aria-label={label}
    >
      {copied
        ? <Check size={iconSize} className="text-green-500" />
        : <Copy size={iconSize} />
      }
    </button>
  )
}
