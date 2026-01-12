import Nav from "../Nav"

export default function About() {
    return (
        <>
            <Nav />
            <main className="max-w-3xl mx-auto px-6 py-12 space-y-10">
                <header className="space-y-3">
                    <p className="text-gray-600">
                        Tentang
                    </p>
                </header>
                
                <section className="text-sm text-gray-600">
                    <p className="mb-3 py-3">Apa2 nak ubah roger</p>
                    <img src="/image/spanj.jpg" />
                
                </section>

            </main>
        </>
    )
}
