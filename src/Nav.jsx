import { Link, NavLink } from "react-router-dom"

export default function Nav() {
    return (
        <header className="border-b border-gray-200 bg-yellow-100">
            <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="text-lg font-semibold tracking-wide">
                    Chess Malaysia
                </div>

                <div className="flex gap-6 text-sm">
                    {[
                        ["/", "Muka Depan"],
                        ["/manual", "Panduan Penggunaan"],
                        ["/about", "Tentang"]
                    ].map(([to, label]) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                `transition-colors ${isActive
                                    ? "text-black font-medium"
                                    : "text-gray-500 hover:text-black"
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </header>
    )
}
