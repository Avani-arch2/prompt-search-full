export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-4xl">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Prompt Search</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">Search the best prompts across niches — free and fast.</p>
        </header>
        <main>{children}</main>
      </div>
    </div>
  )
}
