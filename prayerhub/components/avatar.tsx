import { useState } from "react";

// props for the avatar component
interface AvatarProps {
    size?: 'lg' | 'sm' | 'xs' | 'xl'; // Size of the avatar, default is 'sm'
    url?: string; // URL of the avatar image
    initials?: string; // Initials to display if no image
}

export default function Avatar({ size, url, initials }: AvatarProps) {
    // handle image loading errors
    const [imgError, setImgError] = useState(false);

    // set size classes based on prop
    let width = 'w-10 h-10'; // default size for 'sm'
    let textSize = 'text-lg';
    if (size === 'lg') {
        width = 'w-16 h-16'; // larger size for 'lg'
        textSize = 'text-3xl';
    }
    if (size === 'xl') {
        width = 'w-32 h-32'; // extra large size for 'xl'
        textSize = 'text-6xl';
    }
    if (size === 'xs') {
        width = 'w-8 h-8'; // smaller size for 'xs'
        textSize = 'text-sm';
    }

    // show image if we have a url and no error
    if (url && !imgError) {
        return (
            <div className={`${width} rounded-full overflow-hidden bg-gray-200`}>
                <img
                    src={url}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                    onError={() => setImgError(true)}
                />
            </div>
        );
    } 
    // show initials if provided
    else if (initials) {
        return (
            <div className={`${width} rounded-full flex items-center justify-center bg-[#C41E3A]`}>
                <span className={`font-medium ${textSize} text-white select-none`}>{initials.toUpperCase()}</span>
            </div>
        );
    } 
    // fallback to question mark
    else {
        return (
            <div className={`${width} rounded-full flex items-center justify-center bg-[#C41E3A]`}>
                <span className={`font-medium ${textSize} text-white select-none`}>?</span>
            </div>
        );
    }
}