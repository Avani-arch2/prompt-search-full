import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState('')

  function handleChange(e) {
    setQ(e.target.value)
    onSearch(e.target.value)
  }

  return (
    <div className="flex gap-2 items-center">
      <input
        value={q}
        onChange={handleChange}
        placeholder="Search prompts (e.g., marketing, coding, story)..."
        className="w-full p-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
      />
    </div>
  )
}
