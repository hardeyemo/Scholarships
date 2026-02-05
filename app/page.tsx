import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Welcome to Scholarship Hub</h1>
      <p className="mb-4">Find fully funded scholarships and study opportunities worldwide.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/scholarships/country/usa" className="p-4 bg-white rounded shadow hover:bg-blue-50">USA Scholarships</Link>
        <Link href="/scholarships/country/canada" className="p-4 bg-white rounded shadow hover:bg-blue-50">Canada Scholarships</Link>
        <Link href="/scholarships/country/uk" className="p-4 bg-white rounded shadow hover:bg-blue-50">UK Scholarships</Link>
      </div>
    </div>
  )
}
