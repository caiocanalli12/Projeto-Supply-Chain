import React from 'react';

const Header = () => {
    return (
        <header className="text-center md:text-left max-w-4xl">
            <h1 className="title-primary mb-4 leading-none">
                BeautyTech Supply Chain 360º
            </h1>
            <h2 className="text-xl md:text-3xl font-medium text-military-green/80 mb-8 border-l-4 border-military-green pl-6 py-2">
                Controle Logístico, Gestão de Risco e Auditoria Autônoma com IA.
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-military-green font-medium">
                Plataforma integrada desenvolvida para monitorar gargalos logísticos e utilizar
                Inteligência Artificial (LLM) na notificação automática de fornecedores com
                alta taxa de defeitos.
            </p>
        </header>
    );
};

export default Header;
