import { ReactNode } from 'react';

interface LayoutProps {
    children: ReactNode;
    params: { slug: string };
}

export default function ContactLayout({ children, params }: LayoutProps) {
    return <>{children}</>;
}

export async function generateStaticParams() {
    return [
        { slug: 'default' },
        { slug: 'test' },
        { slug: 'demo' },
        { slug: '1764314567290' }
    ];
}

export const dynamicParams = true;
