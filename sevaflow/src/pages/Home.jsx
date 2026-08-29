import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  FileText,
  Brain,
  Send,
  Search,
  Sparkles,
} from "lucide-react";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-100 via-[#f5f7ff] to-teal-100 text-[#172033]">

      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

        {/* Indigo */}
        <div className="absolute -left-48 -top-48 h-[650px] w-[650px] rounded-full bg-indigo-400/30 blur-[110px]" />

        {/* Violet */}
        <div className="absolute left-[30%] top-[5%] h-[500px] w-[500px] rounded-full bg-violet-400/20 blur-[120px]" />

        {/* Teal */}
        <div className="absolute -right-48 top-[25%] h-[650px] w-[650px] rounded-full bg-teal-400/25 blur-[110px]" />

        {/* Blue */}
        <div className="absolute bottom-[-300px] left-[20%] h-[600px] w-[600px] rounded-full bg-blue-400/20 blur-[120px]" />

      </div>


      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">

        <div className="text-xl font-extrabold tracking-[-0.5px] text-[#172033]">
          SevaFlow
        </div>

        <div className="flex items-center gap-2">

          <button
            onClick={() => navigate("/login")}
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition duration-200 hover:bg-white/70 hover:text-slate-900"
          >
            Sign in
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="rounded-xl bg-[#172033] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-900/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl"
          >
            Get started
          </button>

        </div>

      </header>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main>


        {/* =================================================
            HERO
        ================================================= */}

        <section className="relative mx-auto max-w-5xl px-6 pb-32 pt-24 text-center">

          {/* Hero glow */}

          <div className="pointer-events-none absolute left-1/2 top-16 -z-10 h-[450px] w-[750px] -translate-x-1/2 rounded-full bg-indigo-300/25 blur-[110px]" />


          {/* Badge */}

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/75 px-4 py-2 text-sm font-semibold text-indigo-600 shadow-md shadow-indigo-500/10 backdrop-blur">

            <Sparkles size={15} />

            Public service, made simpler

          </div>


          {/* Heading */}

          <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-[-2.5px] sm:text-6xl md:text-7xl">

            Tell us what's wrong.

            <br />

            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-teal-500 bg-clip-text text-transparent">
              We'll handle the rest.
            </span>

          </h1>


          {/* Description */}

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">

            Describe a problem in plain language.

            <br />

            We'll help turn it into a complaint for the right department.

          </p>


          {/* CTA */}

          <button
            onClick={() => navigate("/signup")}
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#172033] px-6 py-3.5 text-base font-bold text-white shadow-xl shadow-slate-900/25 transition duration-200 hover:-translate-y-1 hover:shadow-2xl"
          >
            Get started

            <ArrowRight size={19} />

          </button>

        </section>



        {/* =================================================
            HOW IT WORKS
        ================================================= */}

        <section
          id="how-it-works"
          className="relative border-y border-indigo-100/80 bg-gradient-to-b from-indigo-50/70 via-white/50 to-teal-50/70 px-6 py-24 backdrop-blur-sm"
        >

          {/* Section background glows */}

          <div className="pointer-events-none absolute left-0 top-0 h-[350px] w-[350px] rounded-full bg-indigo-300/20 blur-[100px]" />

          <div className="pointer-events-none absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-teal-300/20 blur-[100px]" />


          <div className="relative mx-auto max-w-6xl">


            {/* Heading */}

            <div className="mb-12 text-center">

              <div className="mb-4 inline-flex rounded-full border border-indigo-200 bg-indigo-100/80 px-3 py-1.5 text-xs font-extrabold tracking-wider text-indigo-600">
                HOW IT WORKS
              </div>

              <h2 className="text-4xl font-extrabold tracking-[-1.5px] text-[#172033] sm:text-5xl">
                From problem to progress.
              </h2>

              <p className="mt-4 text-base text-slate-500">
                Four simple steps. No complicated forms.
              </p>

            </div>



            {/* Cards */}

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">


              {/* CARD 1 */}

              <ProcessCard
                number="01"
                title="Describe"
                description="Tell us what happened in your own words."
                icon={<FileText size={22} />}
                iconClass="bg-indigo-100 text-indigo-600"
                cardClass="border-indigo-200 bg-gradient-to-br from-white via-indigo-50 to-indigo-100/80"
              />


              {/* CARD 2 */}

              <ProcessCard
                number="02"
                title="Understand"
                description="AI identifies the issue and the likely department."
                icon={<Brain size={22} />}
                iconClass="bg-emerald-100 text-emerald-600"
                cardClass="border-emerald-200 bg-gradient-to-br from-white via-emerald-50 to-emerald-100/80"
              />


              {/* CARD 3 */}

              <ProcessCard
                number="03"
                title="Review"
                description="Check the complaint before sending it."
                icon={<Send size={22} />}
                iconClass="bg-orange-100 text-orange-600"
                cardClass="border-orange-200 bg-gradient-to-br from-white via-orange-50 to-orange-100/80"
              />


              {/* CARD 4 */}

              <ProcessCard
                number="04"
                title="Track"
                description="Follow your complaint until the issue is resolved."
                icon={<Search size={22} />}
                iconClass="bg-cyan-100 text-cyan-600"
                cardClass="border-cyan-200 bg-gradient-to-br from-white via-cyan-50 to-cyan-100/80"
              />

            </div>

          </div>

        </section>



        {/* =================================================
            BOTTOM CTA
        ================================================= */}

        <section className="relative px-6 py-24">

          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-300/15 blur-[120px]" />


          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-100 via-violet-50 to-teal-100 px-8 py-20 text-center shadow-2xl shadow-indigo-900/10">


            {/* Decorative glow */}

            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-400/25 blur-[80px]" />

            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-400/25 blur-[80px]" />


            <div className="relative">


              {/* Icon */}

              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-500 shadow-lg shadow-indigo-500/10">

                <Send size={22} />

              </div>


              {/* Heading */}

              <h2 className="text-3xl font-extrabold tracking-[-1px] text-[#172033] sm:text-4xl">
                Your complaints. One place.
              </h2>


              {/* Description */}

              <p className="mx-auto mt-4 max-w-lg text-base text-slate-600">
                Create an account to file and track your complaints.
              </p>


              {/* Button */}

              <button
                onClick={() => navigate("/signup")}
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#172033] px-6 py-3.5 font-bold text-white shadow-xl shadow-slate-900/20 transition duration-200 hover:-translate-y-1 hover:shadow-2xl"
              >
                Create account

                <ArrowRight size={18} />

              </button>

            </div>

          </div>

        </section>

      </main>



      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="mx-auto flex max-w-6xl items-center justify-between border-t border-indigo-200/50 px-6 py-7 text-sm text-slate-400">

        <span className="font-bold text-slate-500">
          SevaFlow
        </span>

        <span>
          Public service assistant
        </span>

      </footer>

    </div>
  );
}


/* =========================================================
   PROCESS CARD
========================================================= */

function ProcessCard({
  number,
  title,
  description,
  icon,
  iconClass,
  cardClass,
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border p-6 shadow-lg shadow-slate-900/5 backdrop-blur transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${cardClass}`}
    >

      {/* Top gradient */}

      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-teal-400 opacity-60 transition group-hover:opacity-100" />


      {/* Card header */}

      <div className="flex items-center justify-between">

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-sm ${iconClass}`}
        >
          {icon}
        </div>

        <span className="text-sm font-extrabold text-slate-400">
          {number}
        </span>

      </div>


      {/* Content */}

      <h3 className="mt-7 text-xl font-bold text-[#172033]">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-600">
        {description}
      </p>


      {/* Check */}

      <div className="mt-7 flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-slate-500 shadow-sm">
        <Check size={13} />
      </div>

    </div>
  );
}

export default Home;