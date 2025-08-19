import { useEffect, useState } from "react";

const getTargetDate = () => {
  const now = new Date();
  now.setDate(now.getDate() + 7);
  now.setHours(0, 0, 0, 0);
  return now;
};

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState(targetDate - new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(targetDate - new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);
  const totalSeconds = Math.max(0, Math.floor(timeLeft / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export default function OurMedTeam() {
  const targetDate = getTargetDate();
  const { days, hours, minutes, seconds } = useCountdown(targetDate);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-purple-200 animate-fadein">
      <div className="bg-white/80 shadow-2xl rounded-3xl px-8 py-12 flex flex-col items-center max-w-lg w-full backdrop-blur-lg border border-purple-100 animate-slidein">
        <h1 className="text-4xl md:text-5xl font-extrabold text-purple-900 mb-4 animate-pop">
          Coming Soon
        </h1>
        <p className="text-lg text-gray-700 mb-8 font-medium">
          The Medical Team page will be live in:
        </p>
        <div className="flex gap-4 text-center mb-6">
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold text-purple-700 animate-bounceSlow">
              {days}
            </span>
            <span className="text-xs text-gray-500">Days</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold text-purple-700 animate-bounceSlow">
              {hours}
            </span>
            <span className="text-xs text-gray-500">Hours</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold text-purple-700 animate-bounceSlow">
              {minutes}
            </span>
            <span className="text-xs text-gray-500">Minutes</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold text-purple-700 animate-bounceSlow">
              {seconds}
            </span>
            <span className="text-xs text-gray-500">Seconds</span>
          </div>
        </div>
        <p className="text-base text-purple-500 font-semibold animate-fadein2">
          Something amazing is coming your way!
        </p>
      </div>
      <style>{`
				@keyframes fadein { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
				.animate-fadein { animation: fadein 1.2s cubic-bezier(.4,0,.2,1) both; }
				@keyframes fadein2 { from { opacity: 0; } to { opacity: 1; } }
				.animate-fadein2 { animation: fadein2 2.5s 1.2s both; }
				@keyframes slidein { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
				.animate-slidein { animation: slidein 1.2s cubic-bezier(.4,0,.2,1) both; }
				@keyframes pop { 0% { transform: scale(0.8); opacity: 0; } 80% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(1); } }
				.animate-pop { animation: pop 0.7s cubic-bezier(.4,0,.2,1) both; }
				@keyframes bounceSlow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
				.animate-bounceSlow { animation: bounceSlow 2.2s infinite; }
			`}</style>
    </div>
  );
}
