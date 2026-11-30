import axios from 'axios'
import { useEffect, useState } from 'react'

function isPhoneData(data) {
  return (
    Array.isArray(data) &&
    data.every(
      (phone) =>
        phone &&
        typeof phone.model === 'string' &&
        typeof phone.unitsSold === 'number' &&
        phone.unitsSold >= 0,
    )
  )
}

function PhoneChart() {
  const [phones, setPhones] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPhoneData() {
      try {
        const response = await axios.get('/phones.json', {
          signal: controller.signal,
        })

        if (!isPhoneData(response.data)) {
          throw new Error('Phone chart data has an invalid format.')
        }

        setPhones(response.data)
      } catch (requestError) {
        if (axios.isCancel(requestError) || controller.signal.aborted) {
          return
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Could not load phone chart data.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadPhoneData()

    return () => controller.abort()
  }, [])

  const chartContentClass = 'mx-auto w-full max-w-[1600px] px-4 py-10'

  if (isLoading) {
    return (
      <section className={chartContentClass} aria-live="polite">
        <p className="text-center text-slate-300">Loading phone sales...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className={chartContentClass}>
        <p className="text-center text-red-400" role="alert">
          {error}
        </p>
      </section>
    )
  }

  if (phones.length === 0) {
    return (
      <section className={chartContentClass}>
        <p className="text-center text-slate-300">No phone sales data found.</p>
      </section>
    )
  }

  const maxUnitsSold = Math.max(...phones.map((phone) => phone.unitsSold), 1)

  return (
    <section className={chartContentClass} aria-labelledby="phone-chart-title">
      <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 text-white shadow-xl">
        <h2
          id="phone-chart-title"
          className="text-center text-2xl font-bold"
        >
          Phone Sales
        </h2>
        <p className="mt-1 text-center text-sm text-slate-400">
          Fake units sold by phone model
        </p>

        <div className="mt-8 grid grid-cols-2 items-end gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {phones.map((phone) => {
            const barHeight = Math.max(
              (phone.unitsSold / maxUnitsSold) * 100,
              2,
            )

            return (
              <div
                key={phone.model}
                className="flex h-64 min-w-0 flex-col items-center justify-end gap-3"
              >
                <span className="text-sm font-semibold text-slate-200">
                  {phone.unitsSold}
                </span>
                <div className="flex h-44 w-full items-end overflow-hidden rounded-lg bg-white/5">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-cyan-700 to-cyan-300 transition-[height]"
                    style={{ height: `${barHeight}%` }}
                    role="img"
                    aria-label={`${phone.model}: ${phone.unitsSold} units sold`}
                  />
                </div>
                <span className="w-full truncate text-center text-xs text-slate-300">
                  {phone.model}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default PhoneChart
