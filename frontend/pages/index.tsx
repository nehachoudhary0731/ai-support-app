import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-center mb-8">
          AI Customer Support Assistant
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12">
          Get instant answers about our products with AI-powered support
        </p>
        
        <div className="flex justify-center gap-4">
          <Link href="/chat" 
            className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700 transition">
            Start Chat
          </Link>
          <Link href="/admin" 
            className="bg-gray-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-gray-700 transition">
            Admin Panel
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-3">24/7 Availability</h3>
            <p className="text-gray-600">Get instant answers anytime, anywhere</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-3">Product Knowledge</h3>
            <p className="text-gray-600">Accurate information about all our products</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-3">Human-like Interaction</h3>
            <p className="text-gray-600">Natural conversations powered by AI</p>
          </div>
        </div>
      </div>
    </div>
  );
}