import Nav from "../Nav"
import './manual.css'

export default function Manual() {
    return (
        <>
            <Nav />
            <main className="max-w-3xl mx-auto px-6 py-12 space-y-10">
                <header className="space-y-3">
                    <p className="text-gray-600">
                        Panduan Penggunaan
                    </p>
                </header>

                <section className="text-sm text-gray-600">
                    <p className="mb-3 py-3">1. Muatnaik gambar kulit hadapan dan belakang dalam format JPEG/PNG.</p>

                    <p className="mb-3 py-3">Contoh gambar kulit hadapan:
                        <img src="/image/frontcover.png" />
                    </p>

                    <p className="mb-3 py-3">Contoh gambar kulit belakang:
                        <img src="/image/backcover.png" />
                    </p>

                    <p className="mb-3 py-3">2. Masukkan data dalam format markdown (md) mengikut format dibawah. Kalau malas, tampal data anda di chatgpt, suruh dia buat ikut format dibawah:
                    </p>

                    <div>

                        <pre className="code-block">
                            <code>
                                {
`# Johor

## Muar

### Bakri Chess Club
- Type: Kelab
- Address: 35/1, Kompleks Perniagaan Bakri, Jalan Bakri
- Contact: +60 12-345 6789
- Email: bakrichessclub@gmail.com
- Notes: Weekend casual and rated games

## Segamat

### Alison Chess Club
- Type: Kelab
- Address: Jalan Sendayan
- Contact: +60 12-222 3212
- Email: amirudin77@gmail.com
- Notes: Weekend casual, beginners class

### Syarikat Permainan Rekreasi Sdn Bhd
- Type: Syarikat
- Address: Jalan Murai 2/8
- Contact: +606 889 2120
- Email: spr_malaysia@gmail.com
- Notes: Chess set, premium

# Selangor

## Petaling

### Petaling Jaya Chess Academy
- Type: Syarikat
- Address: PJ Uptown
- Website: https://pjchess.my
- Notes: Coaching for kids and adults

### PJ Chess Society
- Type: Kelab
- Address: Damansara
- Contact: +60 11-2222 3333
- Notes: Coaching for kids and adults

## Gombak

## Klang

## Hulu Langat

## Sabak Bernam

## Kuala Langat

## Sepang

## Kuala Selangor

## Hulu Selangor`
}
                            </code>

                        </pre>
                    </div>


                </section>
            </main>
        </>
    )
}
