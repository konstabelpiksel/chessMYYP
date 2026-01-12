import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import Nav from "../Nav";

export default function Home() {
    const navigate = useNavigate();
    const [mdData, setMdData] = useState("")
    const [coverImage, setCoverImage] = useState(null)
    const [backCoverImage, setBackCoverImage] = useState(null)

   
    function generateYP() {
        if (!mdData.trim()) {
            alert("Sila masukkan data Markdown")
            return
        }

        if(coverImage == null){
            alert("Tiada imej kulit hadapan")
            return
        }

        if(backCoverImage == null){
            alert("Tiada imej kulit belakang")
            return
        }

        navigate("/yellow", {
            state: {
                md: mdData,
                cover: coverImage,
                backCover: backCoverImage
            }
        })
    }


    return (
        <>
            <Nav />
            <main className="max-w-3xl mx-auto px-6 py-12 space-y-10">

                <header className="space-y-3">
                    <p className="text-gray-600">
                        Jana Yellow Pages direktori kelab dan syarikat catur di Malaysia dalam format buku cetak.
                    </p>
                </header>

                <section className="text-sm text-gray-600">
                    Baca panduan penggunaan di{" "}
                    <Link
                        to="/manual"
                        className="underline underline-offset-4 hover:text-black"
                    >
                        Panduan Penggunaan
                    </Link>
                    .
                </section>

                <section className="space-y-2">
                    <label className="block text-sm font-medium">
                        Gambar muka hadapan (JPEG / PNG)
                    </label>
                    <input
                        type="file"
                        accept="image/png, image/jpeg"
                        className="block w-full text-sm
                       file:mr-4 file:py-2 file:px-4
                       file:rounded-md file:border
                       file:border-orange-500
                       file:bg-yellow-300
                       file:text-sm file:font-medium
                       hover:file:bg-orange-500"
                        onChange={(e) => setCoverImage(e.target.files[0])}
                        
                    />
                </section>

                <section className="space-y-2">
                    <label className="block text-sm font-medium">
                        Gambar muka belakang (JPEG / PNG)
                    </label>
                    <input
                        type="file"
                        accept="image/png, image/jpeg"
                        className="block w-full text-sm
                       file:mr-4 file:py-2 file:px-4
                       file:rounded-md file:border
                       file:border-orange-500
                       file:bg-yellow-300
                       file:text-sm file:font-medium
                       hover:file:bg-orange-500"
                        onChange={(e) => setBackCoverImage(e.target.files[0])}
                    />
                </section>


                <section className="space-y-3">
                    <label className="block text-sm font-medium">
                        Data (Markdown)
                    </label>

                    <div className="text-xs text-gray-500">
                        Format: Negeri → Daerah → Kelab / Syarikat
                    </div>

                    <textarea
                        value={mdData}
                        onChange={(e) => setMdData(e.target.value)}
                        rows={16}
                        className="w-full rounded-md border border-gray-300
                       font-mono text-sm leading-relaxed
                       p-4
                       focus:outline-none focus:ring-2
                       focus:ring-gray-400"
                    />
                </section>


                <section className="pt-4">
                    <button
                        onClick={generateYP}
                        className="inline-flex items-center bg-yellow-300 rounded-md border border-orange-500 px-6 py-2 text-sm font-medium hover:bg-orange-500 hover:text-white hover:cursor-pointer transition-colors"
                    >
                        Previu Dokumen
                    </button>
                </section>
            </main>

        </>
    );
}