import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { getOptimizedImageUrl, optimizeImageUrl, observeElement } from '@/lib/lite-utils';
import { historyThumbUrl, canonicalGenerationRouteId } from '@/lib/generationFlow';

interface PictureThumbProps {
    imageUrl: string;
    aspectRatio?: string;
    onClick?: () => void;
}

export default function PictureThumb({ imageUrl, aspectRatio = '1/1', onClick }: PictureThumbProps) {
    const [src, setSrc] = useState(imageUrl);

    useEffect(() => {
        setSrc(imageUrl);
    }, [imageUrl]);

    return (
        <div 
            className="picture-thumb" 
            style={{ aspectRatio }}
            onClick={onClick}
        >
            <img
                src={src}
                alt="Creation"
                loading="lazy"
                decoding="async"
                onError={() => {
                    // Fallback or retry logic if needed
                }}
            />
        </div>
    );
}
