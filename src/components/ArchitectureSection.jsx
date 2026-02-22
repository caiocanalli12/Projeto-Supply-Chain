import React, { useState } from 'react';
import n8nImage from '../images/n8n.png';
import mysqlImage from '../images/mysql.png';

const ArchitectureSection = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const openModal = (img, alt) => {
        setSelectedImage({ src: img, alt: alt });
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedImage(null);
        document.body.style.overflow = 'unset';
    };

    return (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch relative">

            {/* Modal Overlay */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-10 transition-opacity duration-300"
                    onClick={closeModal}
                >
                    <button
                        className="fixed top-6 right-6 text-white text-4xl font-bold hover:text-primary-bg transition-colors z-[60]"
                        onClick={closeModal}
                    >
                        &times;
                    </button>
                    <img
                        src={selectedImage.src}
                        alt={selectedImage.alt}
                        className="max-w-full max-h-full object-contain border-2 border-primary-bg/50 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}

            {/* Card A: Motor de IA */}
            <div className="block-card group">
                <div className="flex items-center mb-6">
                    <div className="w-12 h-12 border-2 border-military-green flex items-center justify-center mr-4 bg-military-green/5">
                        <span className="font-bold text-lg">AI</span>
                    </div>
                    <h3 className="title-secondary">
                        Motor de IA (n8n & Groq LLM)
                    </h3>
                </div>

                <p className="text-lg leading-relaxed mb-10 text-justify">
                    Fluxo de automação construído no n8n que varre o banco de dados diariamente em busca
                    de anomalias na qualidade. Utiliza processamento em lote (Looping) para respeitar
                    limites de API (Rate Limits) e aciona o modelo Llama 3 (via Groq) para redigir
                    e enviar e-mails de cobrança formais aos fornecedores através do Gmail.
                </p>

                {/* n8n Image Container */}
                <div
                    className="mt-auto overflow-hidden border-2 border-military-green bg-military-green/5 p-2 cursor-zoom-in group/img"
                    onClick={() => openModal(n8nImage, "Fluxo de Automação n8n")}
                >
                    <div className="overflow-hidden bg-black/5 flex justify-center items-center">
                        <img
                            src={n8nImage}
                            alt="Fluxo de Automação n8n"
                            className="w-full max-w-[600px] h-auto transition-all duration-700 ease-out transform group-hover/img:scale-[1.05]"
                        />
                    </div>
                </div>
            </div>

            {/* Card B: Banco de Dados */}
            <div className="block-card group">
                <div className="flex items-center mb-6">
                    <div className="w-12 h-12 border-2 border-military-green flex items-center justify-center mr-4 bg-military-green/5">
                        <span className="font-bold text-lg">DB</span>
                    </div>
                    <h3 className="title-secondary">
                        Data Warehouse (MySQL)
                    </h3>
                </div>

                <p className="text-lg leading-relaxed mb-10 text-justify">
                    Arquitetura relacional hospedada localmente estruturada em tabelas de
                    Supply Chain (logística, rotas e custos) e Alertas de Qualidade. Armazena o
                    histórico completo das ações tomadas pela IA para auditoria posterior e
                    consumo em tempo real pelo Power BI.
                </p>

                {/* MySQL Image Container */}
                <div
                    className="mt-auto overflow-hidden border-2 border-military-green bg-military-green/5 p-2 cursor-zoom-in group/img"
                    onClick={() => openModal(mysqlImage, "Arquitetura MySQL")}
                >
                    <div className="overflow-hidden bg-white flex justify-center items-center p-4">
                        <img
                            src={mysqlImage}
                            alt="Arquitetura MySQL"
                            className="w-full max-w-[400px] h-auto transition-all duration-700 ease-out transform group-hover/img:scale-[1.05]"
                        />
                    </div>
                </div>
            </div>

        </section>
    );
};

export default ArchitectureSection;
