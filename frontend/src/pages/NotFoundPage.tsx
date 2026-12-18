import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <section className="text-center">
        <h1 className="text-5xl font-bold text-slate-900">404</h1>
        <p className="mt-2 text-slate-600">페이지를 찾을 수 없습니다.</p>
        <Link to="/" className="mt-6 inline-block text-blue-600 hover:underline">
          홈으로 이동
        </Link>
      </section>
    </main>
  )
}

export default NotFoundPage
