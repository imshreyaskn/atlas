export default function BodyDiagram({ stats = [] }) {
    const getIntensity = (category) => {
        const stat = stats.find(s => s.category?.toLowerCase() === category.toLowerCase());
        if (!stat) return 0;
        const sets = parseInt(stat.total_sets) || 0;
        if (sets >= 20) return 1;
        if (sets >= 10) return 0.7;
        if (sets >= 5) return 0.4;
        return 0.2;
    };

    const getMuscleColor = (category) => {
        const intensity = getIntensity(category);
        if (intensity === 0) return 'rgba(255, 255, 255, 0.08)';
        return `rgba(255, 255, 255, ${0.15 + intensity * 0.6})`;
    };

    return (
        <svg viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="35" r="25" fill={getMuscleColor('head')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            <rect x="70" y="65" width="60" height="8" rx="4" fill={getMuscleColor('shoulders')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            <rect x="80" y="75" width="40" height="55" rx="4" fill={getMuscleColor('chest')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            <rect x="82" y="132" width="36" height="40" rx="4" fill={getMuscleColor('core')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            <rect x="55" y="73" width="22" height="50" rx="8" fill={getMuscleColor('arms')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <rect x="123" y="73" width="22" height="50" rx="8" fill={getMuscleColor('arms')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            <rect x="50" y="125" width="18" height="45" rx="6" fill={getMuscleColor('arms')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <rect x="132" y="125" width="18" height="45" rx="6" fill={getMuscleColor('arms')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            <rect x="75" y="175" width="22" height="85" rx="6" fill={getMuscleColor('legs')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <rect x="103" y="175" width="22" height="85" rx="6" fill={getMuscleColor('legs')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            <rect x="73" y="265" width="24" height="80" rx="6" fill={getMuscleColor('legs')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <rect x="103" y="265" width="24" height="80" rx="6" fill={getMuscleColor('legs')} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            <rect x="70" y="350" width="28" height="15" rx="4" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <rect x="102" y="350" width="28" height="15" rx="4" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        </svg>
    );
}
