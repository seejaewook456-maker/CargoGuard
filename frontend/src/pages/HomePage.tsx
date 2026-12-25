import { ShieldCheck } from 'lucide-react'

function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <section className="w-full max-w-md text-center">
        <ShieldCheck className="mx-auto mb-4 size-12 text-blue-600" aria-hidden="true" />
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">CargoGuard</h1>
        <p className="mt-2 text-base text-slate-600 sm:text-lg">AI 화물 적재 안전 점검 서비스</p>
        <p className="mt-6 inline-block rounded-full bg-green-100 px-4 py-1 text-sm font-medium text-green-700">
          Frontend Development Environment Ready
        </p>
      </section>
    </main>
  )
}

export default HomePage
