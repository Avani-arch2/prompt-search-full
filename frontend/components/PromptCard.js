export default function PromptCard({ p, onCopy, onUpvote }) {
  return (
    <div className="bg-white shadow-sm rounded-lg p-4 mb-3 border dark:bg-gray-900 dark:border-gray-700">
      <div className="flex justify-between items-start">
        <div className="text-sm text-gray-600 dark:text-gray-300">{p.tags}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400">Score: {p.score}</div>
      </div>
      <div className="mt-2 text-gray-800 dark:text-gray-100 whitespace-pre-line">{p.prompt}</div>
      <div className="mt-3 flex gap-2">
        <button onClick={() => onCopy(p.prompt)} className="px-3 py-1 rounded-md bg-blue-500 text-white text-sm">Copy</button>
        <button onClick={() => onUpvote(p.id)} className="px-3 py-1 rounded-md bg-green-500 text-white text-sm">Upvote</button>
        <button onClick={() => {
            const bm = JSON.parse(localStorage.getItem("bookmarks")||"[]");
            if (bm.includes(p.id)) {
              const nb = bm.filter(x=>x!==p.id);
              localStorage.setItem("bookmarks", JSON.stringify(nb));
              alert("Removed bookmark");
            } else {
              bm.push(p.id);
              localStorage.setItem("bookmarks", JSON.stringify(bm));
              alert("Bookmarked");
            }
          }} className="px-3 py-1 rounded-md bg-gray-200 text-gray-800 text-sm">
          Bookmark
        </button>
      </div>
    </div>
  )
}
