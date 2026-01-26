import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="bg-gray-100 text-gray-900">
        <div className="min-h-screen flex flex-col">
          <header className="bg-white shadow-sm">
            <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between">
              <span className="font-bold">Next Dashboard</span>
              <nav className="flex gap-4 text-sm text-gray-600">
                <a href="/" className="hover:text-black">Home</a>
                <a href="/users" className="hover:text-black">Users</a>
                <a href="/posts" className="hover:text-black">Posts</a>
              </nav>
            </div>
          </header>

          <main className="flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
