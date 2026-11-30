import { Cascade, Reveal } from 'react-awesome-reveal'
import { FaChartLine, FaDumbbell, FaUserCheck } from 'react-icons/fa6'

const highlights = [
  {
    title: 'Coaching that cares',
    description:
      'Get practical guidance from people who help you stay focused and train safely.',
    Icon: FaUserCheck,
  },
  {
    title: 'Training for every level',
    description:
      'Choose a plan that fits your routine, whether you are just starting or building strength.',
    Icon: FaDumbbell,
  },
  {
    title: 'Progress you can see',
    description:
      'Build consistent habits and track your progress with support along the way.',
    Icon: FaChartLine,
  },
]

function AwesomeSection() {
  return (
    <section
      id="why-us"
      className="mx-auto w-full max-w-[1600px] px-4 py-16"
    >
      <Reveal
        as="div"
        from={{ opacity: 0, y: 24 }}
        duration={700}
        className="mb-10 text-center"
      >
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
          Made for your next level
        </p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Training that moves you forward
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          More than a workout: get the guidance, flexibility, and motivation to
          make progress at your own pace.
        </p>
      </Reveal>

      <Cascade
        as="div"
        from={{ opacity: 0, y: 28 }}
        duration={650}
        interval={120}
        className="grid gap-5 md:grid-cols-3"
      >
        {highlights.map(({ title, description, Icon }) => (
          <article
            key={title}
            className="group rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-7 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300 transition group-hover:bg-cyan-400/20">
              <Icon size={22} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 leading-relaxed text-slate-400">{description}</p>
          </article>
        ))}
      </Cascade>
    </section>
  )
}

export default AwesomeSection
