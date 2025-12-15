'use client';

import { QRCodeSVG } from 'qrcode.react';
import { useState, useEffect } from 'react';
import { getProvider } from '@/services/blockchain';
import { generateQRCodeData, encodeQRCodeData } from '@/services/qrcode';
import { Download, Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';

interface QRCodeGeneratorProps {
    batchId: string;
}

export function QRCodeGenerator({ batchId }: QRCodeGeneratorProps) {
    const [qrData, setQrData] = useState<string>('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        generateQR();
    }, [batchId]);

    const generateQR = async () => {
        setLoading(true);
        setError(null);

        try {
            const provider = getProvider();
            if (!provider) {
                throw new Error('No Ethereum provider found');
            }

            const signer = await provider.getSigner();
            const qrCodeData = await generateQRCodeData(batchId, signer);
            const encoded = encodeQRCodeData(qrCodeData);
            setQrData(encoded);
        } catch (err: any) {
            setError(err.message || 'Failed to generate QR code');
            console.error('Failed to generate QR code:', err);
        } finally {
            setLoading(false);
        }
    };

    const downloadQR = () => {
        const canvas = document.getElementById(`qr-${batchId}`) as HTMLCanvasElement;
        if (!canvas) return;

        const svg = canvas.querySelector('svg');
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const svgUrl = URL.createObjectURL(svgBlob);

        const downloadLink = document.createElement('a');
        downloadLink.href = svgUrl;
        downloadLink.download = `${batchId}-qr.svg`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(svgUrl);
    };

    const handleCopy = async () => {
        const success = await copyToClipboard(qrData);
        if (success) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center p-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 text-base">
                {error}
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center gap-4 p-6 bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-lg border border-gray-700">
            <div id={`qr-${batchId}`} className="p-4 bg-white rounded-lg">
                <QRCodeSVG
                    value={qrData}
                    size={256}
                    level="H"
                    includeMargin={true}
                />
            </div>

            <div className="flex gap-2">
                <button
                    onClick={downloadQR}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all font-semibold"
                >
                    <Download className="w-4 h-4" />
                    Download QR
                </button>

                <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-gray-100 rounded-lg hover:bg-gray-600 transition-colors font-semibold"
                >
                    {copied ? (
                        <>
                            <Check className="w-4 h-4" />
                            Copied!
                        </>
                    ) : (
                        <>
                            <Copy className="w-4 h-4" />
                            Copy Data
                        </>
                    )}
                </button>
            </div>

            <div className="text-sm text-gray-400 text-center max-w-xs">
                This QR code contains a cryptographic signature that prevents counterfeiting.
                Valid for 24 hours from generation.
            </div>
        </div>
    );
}
