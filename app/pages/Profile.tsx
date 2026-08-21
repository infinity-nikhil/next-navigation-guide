"use client"

import { useRouter } from 'next/navigation';

export default function Profile() {
    const router = useRouter();
    
    const handleNav = () => {
        router.push('/dashboard');
    };

    return (
        <div>
            <h1>Profile page</h1>
            <button onClick={handleNav}>Go to dashboard</button>
        </div>
    )
}