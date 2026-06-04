interface OrbitProps {
  radius: number;
  sceneSize: number;
}

export function Orbit({ radius, sceneSize }: OrbitProps) {
  const center = sceneSize / 2;
  return (
    <svg
      className="absolute inset-0 pointer-events-none"
      width={sceneSize}
      height={sceneSize}
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="rgba(201, 168, 76, 0.25)"
        strokeWidth={1}
      />
    </svg>
  );
}
