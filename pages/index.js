
import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>AI Resume Roaster | Improve Your Resume</title>
        <meta
          name="description"
          content="Get honest AI-powered feedback and improve your resume."
        />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-[#F9F5CE] via-[#FFF9E8] to-[#FFA0C2]/50 flex flex-col">

        <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <h2 className="text-xl md:text-2xl font-extrabold text-[#9E7E44]">
            AI Resume Roaster
          </h2>

          <Link
            href="/upload"
            className="bg-[#9E7E44] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#806536] transition"
          >
            Get Started
          </Link>
        </nav>

        <section className="flex-1 flex items-center justify-center px-6 py-16">
          <div className="max-w-4xl text-center">

            <div className="inline-block bg-white/70 border border-[#E3CE8B] rounded-full px-5 py-2 mb-8">
              <p className="text-sm font-bold tracking-wide text-[#9E7E44]">
                YOUR CAREER DESERVES BETTER
              </p>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-[#49391F] leading-tight mb-7">
              Your Resume,
              <span className="block text-[#9E7E44]">
                Roasted to Perfection.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#806B45] max-w-2xl mx-auto leading-relaxed mb-10">
              Get honest AI-powered feedback on your resume.
              Discover what needs improvement and make your next
              career opportunity count.
            </p>

            <Link
              href="/upload"
              className="inline-block bg-gradient-to-r from-[#FFA0C2] to-[#E3CE8B] text-[#49391F] px-10 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              Roast My Resume
            </Link>

            <p className="text-sm text-[#9E7E44] mt-5">
              Upload your PDF and get personalised AI feedback.
            </p>

          </div>
        </section>

        <section className="max-w-6xl mx-auto w-full px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-white/80 border border-[#E3CE8B] rounded-2xl p-7 text-center shadow-sm">
              <h3 className="text-xl font-bold text-[#49391F] mb-3">
                Honest Feedback
              </h3>
              <p className="text-[#806B45] leading-relaxed">
                Get straightforward feedback about your resume's strengths and weaknesses.
              </p>
            </div>

            <div className="bg-white/80 border border-[#E3CE8B] rounded-2xl p-7 text-center shadow-sm">
              <h3 className="text-xl font-bold text-[#49391F] mb-3">
                AI Resume Score
              </h3>
              <p className="text-[#806B45] leading-relaxed">
                Understand how your resume performs with an AI-generated score.
              </p>
            </div>

            <div className="bg-white/80 border border-[#E3CE8B] rounded-2xl p-7 text-center shadow-sm">
              <h3 className="text-xl font-bold text-[#49391F] mb-3">
                Actionable Tips
              </h3>
              <p className="text-[#806B45] leading-relaxed">
                Receive three practical suggestions to improve your resume.
              </p>
            </div>

          </div>
        </section>

        <footer className="text-center py-6 border-t border-[#E3CE8B]">
          <p className="text-sm text-[#9E7E44]">
            AI Resume Roaster · Built to help you grow.
          </p>
        </footer>

      </main>
    </>
  );
}
