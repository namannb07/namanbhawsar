import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Naman Bhawsar — AI Engineer',
  description:
    'Portfolio of Naman Bhawsar, an AI Engineer specialising in industrial computer vision, object detection, and edge AI deployment on NVIDIA Jetson hardware.',
  keywords: [
    'AI Engineer',
    'Computer Vision',
    'Edge AI',
    'NVIDIA Jetson',
    'TensorRT',
    'Deep Learning',
    'Object Detection',
    'Naman Bhawsar',
  ],
  authors: [{ name: 'Naman Bhawsar' }],
  openGraph: {
    title: 'Naman Bhawsar — AI Engineer',
    description:
      'Turning pixels into production systems. Industrial computer vision & edge AI deployment.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
