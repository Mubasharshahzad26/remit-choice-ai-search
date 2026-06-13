import React from 'react';

interface CtaCardProps {
    title: string;
    description: string;
    buttonText: string;
    href: string;
    icon: React.FC<{ className?: string }>;
}

export const CtaCard: React.FC<CtaCardProps> = ({ title, description, buttonText, href, icon: Icon }) => {
    const isAnchor = href.startsWith('#');

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (isAnchor) {
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                 targetElement.scrollIntoView({ behavior: 'smooth' });
                 const input = (targetElement as HTMLElement).querySelector('input');
                 if(input) input.focus();
            }
        }
    };

    return (
        <div className="bg-primary text-white p-5 rounded-lg shadow-md flex flex-col items-start h-full transform hover:-translate-y-1 transition-transform duration-300">
            <div className="bg-white/20 p-2 rounded-lg mb-3">
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-sm opacity-90 flex-grow mb-4">{description}</p>
            <a
                href={href}
                onClick={isAnchor ? handleClick : undefined}
                target={isAnchor ? '_self' : '_blank'}
                rel={isAnchor ? '' : 'noopener noreferrer'}
                className="w-full text-center bg-white text-primary font-semibold py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
            >
                {buttonText}
            </a>
        </div>
    );
};