import Link from 'next/link';

export default function FullyFunded() {
  // Sample scholarship data
  const scholarships = [
    {
      id: 1,
      title: "Erasmus Mundus Scholarships 2026",
      description: "Fully funded scholarships for Masters students in Europe.",
      link: "#"
    },
    {
      id: 2,
      title: "DAAD Scholarships Germany 2026",
      description: "Fully funded postgraduate scholarships in Germany.",
      link: "#"
    },
    {
      id: 3,
      title: "Chevening Scholarships UK 2026",
      description: "Fully funded scholarships for study in the UK.",
      link: "#"
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Fully Funded Scholarships</h1>
      <p className="mb-6">Browse top fully funded scholarships available worldwide.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scholarships.map(scholarship => (
          <div key={scholarship.id} className="p-4 bg-white rounded shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">{scholarship.title}</h2>
            <p className="mb-2">{scholarship.description}</p>
            <Link href={scholarship.link} className="text-blue-600 hover:underline">
              Apply Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
