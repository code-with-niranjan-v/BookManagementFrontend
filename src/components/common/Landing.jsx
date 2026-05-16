import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  const gotoLogin = () => {
    navigate("/login");
  };
  const gotoSignUp = () => {
    navigate("/register");
  };
  return (
    <div className="min-h-screen bg-[#0B0D11] text-white overflow-hidden">
      <nav className="h-[80px] border-b border-[#2B2B2B] flex items-center justify-between px-8 lg:px-16 bg-[#0B0D11] sticky top-0 z-50">
        <div>
          <h1 className="text-[#F6E7B2] text-3xl lg:text-4xl font-bold">
            Book Management
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-10 text-[#D4D4D8] font-medium">
          <button
            onClick={gotoLogin}
            className="hover:text-[#FACC15] transition-all"
          >
            Login
          </button>

          <button
            onClick={gotoSignUp}
            className="hover:text-[#FACC15] transition-all"
          >
            Register
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={gotoLogin}
            className="border border-[#3B3B3B] px-5 py-2 rounded-lg hover:border-[#FACC15] hover:text-[#FACC15] transition-all"
          >
            Login
          </button>

          <button
            onClick={gotoSignUp}
            className="bg-[#FACC15] text-[#3F3100] px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition-all"
          >
            Get Started
          </button>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-8 lg:px-16 py-20 lg:py-28 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 border border-[#2B2B2B] bg-[#111318] px-4 py-2 rounded-full mb-8">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <p className="text-[#D4D4D8] text-sm">
              Real-time repository management system
            </p>
          </div>

          <h1 className="text-6xl lg:text-8xl font-bold leading-tight mb-6 text-[#F9FAFB]">
            Modern
            <span className="block text-[#FACC15]">Book Repository</span>
          </h1>

          <p className="text-[#A1A1AA] text-xl leading-relaxed mb-10 max-w-xl">
            Manage books, authors, ISBN records, and repository analytics with a
            modern dashboard built for performance and simplicity.
          </p>

          <div className="flex flex-wrap gap-5 mb-12">
            <button
              onClick={gotoLogin}
              className="bg-[#FACC15] hover:opacity-90 transition-all text-[#3F3100] px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-yellow-500/10"
            >
              Launch Dashboard
            </button>
          </div>

          <div className="flex items-center gap-10 flex-wrap">
            <div>
              <h1 className="text-4xl font-bold text-[#FACC15]">10K+</h1>
              <p className="text-[#71717A] mt-1">Books Managed</p>
            </div>

            <div>
              <h1 className="text-4xl font-bold text-[#FACC15]">2K+</h1>
              <p className="text-[#71717A] mt-1">Authors Indexed</p>
            </div>

            <div>
              <h1 className="text-4xl font-bold text-[#FACC15]">99.9%</h1>
              <p className="text-[#71717A] mt-1">System Uptime</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-yellow-500/10 blur-3xl rounded-full" />

          <div className="relative bg-[#111318] border border-[#2B2B2B] rounded-3xl overflow-hidden shadow-2xl">
            <div className="h-[70px] border-b border-[#2B2B2B] flex items-center justify-between px-6 bg-[#0E1015]">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>

              <p className="text-[#71717A] text-sm">Repository Dashboard</p>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-[#0B0D11] border border-[#2B2B2B] rounded-2xl p-6">
                  <p className="text-[#A1A1AA] text-sm mb-3 tracking-[2px]">
                    TOTAL BOOKS
                  </p>

                  <h1 className="text-5xl font-bold text-[#FACC15] mb-2">
                    12K
                  </h1>

                  <p className="text-green-400 text-sm">
                    +24% repository growth
                  </p>
                </div>

                <div className="bg-[#0B0D11] border border-[#2B2B2B] rounded-2xl p-6">
                  <p className="text-[#A1A1AA] text-sm mb-3 tracking-[2px]">
                    AUTHORS
                  </p>

                  <h1 className="text-5xl font-bold text-[#FACC15] mb-2">
                    842
                  </h1>

                  <p className="text-green-400 text-sm">
                    Verified author records
                  </p>
                </div>
              </div>

              <div className="bg-[#0B0D11] border border-[#2B2B2B] rounded-2xl overflow-hidden">
                <div className="px-6 py-5 border-b border-[#2B2B2B] flex items-center justify-between">
                  <h1 className="text-xl font-semibold">Repository Activity</h1>

                  <button className="bg-[#FACC15] text-[#3F3100] px-4 py-2 rounded-lg font-semibold text-sm">
                    + Add Book
                  </button>
                </div>

                <div className="divide-y divide-[#2B2B2B]">
                  {[
                    {
                      title: "Clean Architecture",
                      author: "Robert C. Martin",
                    },
                    {
                      title: "Effective Java",
                      author: "Joshua Bloch",
                    },
                    {
                      title: "System Design Interview",
                      author: "Alex Xu",
                    },
                  ].map((book, index) => (
                    <div
                      key={index}
                      className="px-6 py-5 flex items-center justify-between hover:bg-[#161922] transition-all"
                    >
                      <div>
                        <h1 className="font-medium text-lg">{book.title}</h1>

                        <p className="text-[#71717A] text-sm mt-1">
                          {book.author}
                        </p>
                      </div>

                      <div className="w-10 h-10 rounded-full bg-[#FACC15]/10 border border-[#FACC15]/20 flex items-center justify-center text-[#FACC15] font-bold">
                        B
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="text-center mb-16">
          <p className="text-[#FACC15] font-semibold tracking-[3px] mb-4">
            FEATURES
          </p>

          <h1 className="text-5xl font-bold mb-5">
            Built for Modern Libraries
          </h1>

          <p className="text-[#A1A1AA] text-xl max-w-3xl mx-auto leading-relaxed">
            Everything you need to manage repositories, track inventory, and
            organize large-scale book systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Repository Management",
              desc: "Organize thousands of books with real-time indexing and search.",
            },
            {
              title: "Advanced Search",
              desc: "Search instantly using title, ISBN, and repository filters.",
            },
            {
              title: "Secure Access",
              desc: "JWT authentication with protected routes and secure APIs.",
            },
            {
              title: "Responsive UI",
              desc: "Modern responsive dashboard optimized for all devices.",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-[#111318] border border-[#2B2B2B] rounded-3xl p-8 hover:border-[#FACC15]/40 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#FACC15]/10 border border-[#FACC15]/20 flex items-center justify-center mb-6 text-[#FACC15] text-2xl font-bold">
                {index + 1}
              </div>

              <h1 className="text-2xl font-bold mb-4">{feature.title}</h1>

              <p className="text-[#A1A1AA] leading-relaxed text-lg">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="bg-[#111318] border border-[#2B2B2B] rounded-[40px] p-12 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-yellow-500/5 blur-3xl" />

          <div className="relative">
            <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              Ready to Build Your
              <span className="block text-[#FACC15]">Digital Repository?</span>
            </h1>

            <p className="text-[#A1A1AA] text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
              Start managing books, authors, and repository analytics with a
              modern scalable platform.
            </p>

            <div className="flex justify-center gap-5 flex-wrap">
              <button
                onClick={gotoSignUp}
                className="bg-[#FACC15] text-[#3F3100] px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all"
              >
                Start Free
              </button>

              <button
                onClick={gotoLogin}
                className="border border-[#3B3B3B] px-8 py-4 rounded-xl font-semibold text-lg hover:border-[#FACC15] hover:text-[#FACC15] transition-all"
              >
                Explore Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
