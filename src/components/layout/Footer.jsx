export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-gray-200 mt-auto">
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    {/* Copyright */}
                    <div className="text-sm text-gray-600">
                        © {currentYear} MediBook. Todos los derechos reservados.
                    </div>

                    {/* Links */}
                    <div className="flex gap-6 text-sm">
                        <a
                            href="/about"
                            className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                            Acerca de
                        </a>
                        <a
                            href="/privacy"
                            className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                            Privacidad
                        </a>
                        <a
                            href="/terms"
                            className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                            Términos
                        </a>
                        <a
                            href="/support"
                            className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                            Soporte
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
