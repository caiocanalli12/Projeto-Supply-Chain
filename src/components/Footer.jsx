import React from 'react';

const Footer = () => {
    return (
        <footer className="flex flex-col md:flex-row justify-between items-center opacity-70">
            <p className="text-military-green font-bold uppercase tracking-widest text-sm mb-4 md:mb-0">
                Caio Canalli - 2026
            </p>
            <p className="text-military-green font-medium">
                Desenvolvido como projeto de portfólio de Engenharia de Dados e Soluções.
            </p>
        </footer>
    );
};

export default Footer;