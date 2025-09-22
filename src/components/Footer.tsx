const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="border-t border-gray-700 pt-6">
            <p className="text-sm text-gray-400 mb-2">
              © {new Date().getFullYear()} Método Mega Hair. Todos os direitos reservados.
            </p>
            <p className="text-xs text-gray-500">
              Desenvolvido por Criativeup Marketing - CNPJ: 07.582.397/0001-16
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;