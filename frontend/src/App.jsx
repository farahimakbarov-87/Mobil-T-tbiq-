import { useEffect, useState } from 'react'

function Merhele({ ad, tarix, bitib, mesul }) {
  return (
    <li className={bitib ? 'kart merhele bitib' : 'kart merhele'}>
      <h3 className="kart-ad">{ad}</h3>
      <p className="esas">{bitib ? 'Bitib' : tarix}</p>
      {mesul && (
        <p className="mesul">
          Məsul: <strong>{mesul}</strong>
        </p>
      )}
    </li>
  )
}

export default function App() {
  const [data, setData] = useState(null)
  const [xeta, setXeta] = useState(false)

  useEffect(() => {
    fetch('/api/sirket')
      .then((r) => {
        if (!r.ok) throw new Error(r.status)
        return r.json()
      })
      .then((d) => {
        setData(d)
        document.title = d.ad
      })
      .catch(() => setXeta(true))
  }, [])

  if (xeta) {
    return (
      <p className="sayt veziyyet" role="alert">
        Məlumat yüklənmədi. Səhifəni yeniləyin.
      </p>
    )
  }
  if (!data) return <p className="sayt veziyyet">Yüklənir…</p>

  return (
    <div className="sayt">
      <header className="bas">
        <div className="en">
          <h1 className="bas-ad">{data.ad}</h1>
          <p className="bas-yazan">Yazan: {data.yazan}</p>
        </div>
      </header>

      <main className="en govde">
        <section aria-labelledby="merheleler">
          <h2 id="merheleler" className="bolme-ad">Mərhələlər</h2>
          <ol className="merheleler">
            {data.merheleler.map((m) => (
              <Merhele key={m.ad} {...m} />
            ))}
          </ol>
        </section>

        <section aria-labelledby="qayda">
          <h2 id="qayda" className="bolme-ad">İş qaydası</h2>
          <div className="qayda">
            <article className="kart">
              <h3 className="kart-ad">Həftəlik görüş</h3>
              <p className="esas">
                {data.heftelik_gorus.gun}, {data.heftelik_gorus.saat}
              </p>
            </article>
            <article className="kart">
              <h3 className="kart-ad">Yeni tələb</h3>
              <p className="esas">{data.yeni_teleb}</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}
