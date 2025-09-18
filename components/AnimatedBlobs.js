export default function AnimatedBlobs() {
  return (
    <div className="pointer-events-none z-0">
      <svg className="absolute top-[-80px] left-[-80px] w-[400px] h-[400px] opacity-30 animate-blob1" viewBox="0 0 400 400" fill="none">
        <ellipse cx="200" cy="200" rx="180" ry="120" fill="#2563eb" />
      </svg>
      <svg className="absolute bottom-[-100px] right-[-100px] w-[350px] h-[350px] opacity-20 animate-blob2" viewBox="0 0 400 400" fill="none">
        <ellipse cx="200" cy="200" rx="160" ry="100" fill="#0ea5e9" />
      </svg>
      <style jsx>{`
        .animate-blob1 {
          animation: blobMove1 18s ease-in-out infinite alternate;
        }
        .animate-blob2 {
          animation: blobMove2 22s ease-in-out infinite alternate;
        }
        @keyframes blobMove1 {
          0% { transform: scale(1) translate(0,0); }
          50% { transform: scale(1.1,0.9) translate(30px, 20px); }
          100% { transform: scale(1) translate(0,0); }
        }
        @keyframes blobMove2 {
          0% { transform: scale(1) translate(0,0); }
          50% { transform: scale(0.95,1.1) translate(-20px, -30px); }
          100% { transform: scale(1) translate(0,0); }
        }
      `}</style>
    </div>
  );
}
