import { Reveal } from 'react-awesome-reveal'
import { FaArrowRight } from 'react-icons/fa6'
import portrait from '../../assets/md-juwel-rana.jpg'

function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950"
    >
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl"
      />
      <div className="mx-auto grid min-h-[600px] w-full max-w-[1600px] items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12">
        <Reveal from="left" duration={700}>
          <div className="relative z-10">
            <p className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-200">
              Your fitness journey starts here
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Build strength.
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Become unstoppable.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Find a membership that fits your goals, get expert guidance, and
              make every workout count.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#pricing"
                className="btn border-0 bg-cyan-400 text-slate-950 hover:bg-cyan-300"
              >
                Explore plans
                <FaArrowRight aria-hidden="true" />
              </a>
              <a
                href="#why-us"
                className="btn btn-outline border-white/20 text-white hover:border-white hover:bg-white/10"
              >
                Why choose us
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal
          from={{ opacity: 0, scale: 0.88 }}
          delay={120}
          duration={800}
          className="relative mx-auto w-full max-w-[420px]"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-full bg-gradient-to-br from-cyan-400/30 to-indigo-500/30 blur-2xl"
          />
          <div className="relative z-10 aspect-square w-full overflow-hidden rounded-full border-4 border-cyan-300/20 shadow-2xl">
            <img
              src={portrait}
              alt="Juwel Rana"
              className="h-full w-full object-cover object-[center_30%]"
            />
          </div>
          <div className="absolute -bottom-5 right-0 z-20 rounded-2xl border border-white/10 bg-slate-950/90 px-5 py-4 shadow-xl backdrop-blur">
            <p className="text-sm text-slate-400">One step at a time</p>
            <p className="mt-1 font-semibold text-white">
              Your next level starts today
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HeroSection
