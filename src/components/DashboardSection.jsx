import React from 'react';

const DashboardSection = () => {
    return (
        <section className="flex justify-center w-full">
            <div className="block-card w-full max-w-[1200px]">
                <h3 className="title-secondary mb-8">
                    Dashboard Executivo e Operacional
                </h3>

                {/* Enforced Aspect Ratio Container */}
                <div className="relative w-full overflow-hidden bg-military-green/5 border border-military-green/20 aspect-video shadow-inner">
                    <iframe
                        title="supplychain"
                        className="absolute top-0 left-0 w-full h-full"
                        src="https://app.powerbi.com/view?r=eyJrIjoiZGVhZWFjNjktNTgzNy00N2NkLWE4OWUtMTFhYWFjZTE0MDQxIiwidCI6ImIxMDUxYzRiLTNiOTQtNDFhYi05NDQxLWU3M2E3MjM0MmZkZCJ9"
                        frameBorder="0"
                        allowFullScreen={true}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default DashboardSection;
