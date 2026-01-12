import { useLocation, Link } from "react-router-dom"
import "./print.css"

export default function Yellow() {
  const location = useLocation()
  const { md, cover, backCover } = location.state || {}

  const handlePrint = () => {
    window.print();
  };

  if (!md) {
    return (
      <main>
        <p>Tiada data. Sila jana dari Laman Utama.</p>
        <Link to="/">Kembali</Link>
      </main>
    );
  }

  const renderTypeIcon = (type) => {
    if (!type) return null;

    // Normalize type to handle casing or extra spaces
    const normalizedType = type.trim().toLowerCase();

    let config = {
      char: type.charAt(0).toUpperCase(),
      bgColor: "bg-gray-400" // Default
    };

    if (normalizedType === "kelab") {
      config = { char: "K", bgColor: "bg-green-600" };
    } else if (normalizedType === "syarikat") {
      config = { char: "S", bgColor: "bg-red-600" };
    }

    return (
      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-white text-[10px] font-bold mr-2 shrink-0 ${config.bgColor}`}>
        {config.char}
      </span>
    );
  };


  function parseMarkdown(md) {
    const lines = md.split("\n")

    const result = []
    let currentState = null
    let currentDistrict = null
    let currentListing = null

    for (let rawLine of lines) {
      const line = rawLine.trim()
      if (!line) continue

      // State
      if (line.startsWith("# ") && !line.startsWith("## ")) {
        currentState = {
          state: line.replace("# ", ""),
          districts: []
        }
        result.push(currentState)
        currentDistrict = null
        continue
      }

      // District
      if (line.startsWith("## ") && !line.startsWith("### ")) {
        currentDistrict = {
          name: line.replace("## ", ""),
          listings: []
        }
        currentState?.districts.push(currentDistrict)
        continue
      }

      // Listing
      if (line.startsWith("### ")) {
        currentListing = {
          name: line.replace("### ", "")
        }
        currentDistrict?.listings.push(currentListing)
        continue
      }

      // Field
      if (line.startsWith("- ")) {
        const match = line.match(/^-\s*([^:]+):\s*(.+)$/)
        if (match && currentListing) {
          const [, key, value] = match
          currentListing[key] = value
        }
      }
    }

    return result
  }

  const data = parseMarkdown(md)

  if (!md) {
    return (
      <main>
        <p>Tiada data. Sila jana dari Laman Utama.</p>
        <Link to="/">Kembali</Link>
      </main>
    )
  }



  return (
    <>
      {/*this div is to be hidden in print style sheet*/}
      <div className="px-5 py-4 bg-gray-200 border-b print:hidden">
        <p className="mb-2 text-sm text-gray-600">Klik pada butang jana untuk hasil akhir (PDF)</p>
        <div className="space-x-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center bg-yellow-300 rounded-md border border-orange-500 px-6 py-2 text-sm font-medium hover:bg-orange-500 hover:text-white hover:cursor-pointer transition-colors"
          >
            Jana (Print/PDF)
          </button>
          <Link to="/" className="inline-flex items-center bg-yellow-300 rounded-md border border-orange-500 px-6 py-2 text-sm font-medium hover:bg-orange-500 hover:text-white hover:cursor-pointer transition-colors">
            ← Kembali
          </Link>
        </div>
      </div>

      <main className="print-container p-8">
        {cover && (
          <section className="print-page-break cover-page">
            <img
              src={URL.createObjectURL(cover)}
              alt="Cover"
              className="full-bleed-img"
            />
          </section>
        )}

        {data.map((state, i) => (
          <section key={i} className="print-page-break">
            <h1 className="text-3xl font-bold mb-6 text-orange-600 border-b-2 border-orange-600 pb-2">
              {state.state}
            </h1>

            {state.districts.map((district, j) => (
              <div key={j} className="mb-10 keep-together">
                <h2 className="text-xl font-semibold mb-3 bg-gray-100 p-2">
                  {district.name}
                </h2>

                {district.listings.length === 0 ? (
                  <p className="italic text-gray-500">Tiada data</p>
                ) : (
                  <table className="w-full border-collapse border border-gray-300 text-sm">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-300 p-2 text-left">Nama</th>
                        <th className="border border-gray-300 p-2">Alamat</th>
                        <th className="border border-gray-300 p-2">No Tel</th>
                        <th className="border border-gray-300 p-2">Email / Web</th>
                        <th className="border border-gray-300 p-2">Nota</th>
                      </tr>
                    </thead>
                    <tbody>
                      {district.listings.map((l, k) => (
                        <tr key={k} className="break-inside-avoid">
                          <td className="border border-gray-300 p-2 font-medium">{l.name} <span>{renderTypeIcon(l.Type)}</span></td>
                          <td className="border border-gray-300 p-2 text-xs">{l.Address}</td>
                          <td className="border border-gray-300 p-2 whitespace-nowrap text-xs">{l.Contact || "-"}</td>
                          <td className="border border-gray-300 p-2 text-xs">
                            {l.Email || l.Website || "-"}
                          </td>
                          <td className="border border-gray-300 p-2 text-xs">{l.Notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            ))}
          </section>
        ))}

        {backCover && (
          <section className="print-page-break cover-page">
            <img
              src={URL.createObjectURL(backCover)}
              alt="BackCover"
              className="full-bleed-img"
            />
          </section>
        )}

      </main>
    </>
  )
}
