import { useState } from "react";
import HistoryTimeline from "../.next/components/HistoryTimeline";

export default function Home() {
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [historyData, setHistoryData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const months = [
    { value: "01", label: "January" },
    { value: "02", label: "February" },
    { value: "03", label: "March" },
    { value: "04", label: "April" },
    { value: "05", label: "May" },
    { value: "06", label: "June" },
    { value: "07", label: "July" },
    { value: "08", label: "August" },
    { value: "09", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ];

  const days = Array.from({ length: 31 }, (_, i) => {
    const day = i + 1;
    return { value: day.toString().padStart(2, "0"), label: day.toString() };
  });

  const handleRevealHistory = async () => {
    if (!selectedMonth || !selectedDay) {
      setError("Please select both a month and day");
      return;
    }

    setIsLoading(true);
    setError(null);
    setHistoryData(null);

    const dateString = `${selectedMonth}-${selectedDay}`;

    try {
      const response = await fetch(`/api/events?date=${dateString}`);
      const data = await response.json();

      if (response.ok) {
        setHistoryData(data);
      } else {
        setError(
          data.message || data.error || "Failed to fetch historical data"
        );
      }
    } catch (err) {
      console.error("Error fetching history:", err);
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedMonth("");
    setSelectedDay("");
    setHistoryData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 relative">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <div className="text-8xl animate-bounce">🎉</div>
          </div>
          <div className="mt-16">
            <h1 className="text-6xl font-extrabold mb-6 text-white drop-shadow-2xl">
              � Birthday History Twin 🌟
            </h1>
            <div className="flex justify-center space-x-2 mb-6">
              <span className="text-3xl animate-pulse">✨</span>
              <span className="text-3xl animate-bounce delay-100">🎭</span>
              <span className="text-3xl animate-pulse delay-200">🎵</span>
              <span className="text-3xl animate-bounce delay-300">🎬</span>
              <span className="text-3xl animate-pulse delay-500">🏆</span>
            </div>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium">
              🔮 Step into your personal time machine and discover the AMAZING
              events, legendary celebrities, chart-busting hits, and blockbuster
              movies that share your birthday! Your special day has been making
              history for centuries! 🚀
            </p>
          </div>
        </div>

        {/* Date Selection Form */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 mb-8 shadow-2xl border-4 border-yellow-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-500 via-yellow-500 to-purple-500"></div>
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
              🎯 Choose Your Epic Date! 🎯
            </h2>
            <p className="text-gray-600 font-medium">
              Pick any date and prepare to be amazed!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-end">
            {/* Month Selection */}
            <div className="relative">
              <label
                htmlFor="month"
                className="block text-lg font-bold text-purple-700 mb-3"
              >
                📅 Month
              </label>
              <select
                id="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-4 bg-gradient-to-r from-purple-50 to-pink-50 border-3 border-purple-300 rounded-2xl text-purple-900 font-semibold focus:ring-4 focus:ring-purple-300 focus:border-purple-500 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <option value="">🌟 Choose a month</option>
                {months.map((month) => (
                  <option key={month.value} value={month.value}>
                    {month.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Day Selection */}
            <div className="relative">
              <label
                htmlFor="day"
                className="block text-lg font-bold text-blue-700 mb-3"
              >
                📆 Day
              </label>
              <select
                id="day"
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="w-full px-4 py-4 bg-gradient-to-r from-blue-50 to-teal-50 border-3 border-blue-300 rounded-2xl text-blue-900 font-semibold focus:ring-4 focus:ring-blue-300 focus:border-blue-500 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <option value="">🎪 Choose a day</option>
                {days.map((day) => (
                  <option key={day.value} value={day.value}>
                    {day.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleRevealHistory}
                disabled={isLoading || !selectedMonth || !selectedDay}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl disabled:shadow-none transition-all transform hover:scale-110 disabled:scale-100 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    🔮 Time Traveling...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    🚀 REVEAL THE MAGIC! ✨
                  </span>
                )}
              </button>

              {(historyData || error) && (
                <button
                  onClick={handleReset}
                  className="px-6 py-4 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  🔄 Try Again
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-16 bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-dashed border-rainbow">
            <div className="relative mb-8">
              <div className="inline-block animate-spin rounded-full h-20 w-20 border-6 border-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl animate-pulse">⏰</span>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 animate-pulse">
                🌟 MAGIC IN PROGRESS! 🌟
              </h3>
              <p className="text-xl text-gray-700 font-semibold">
                🔮 Traveling through time to find your birthday twins...
              </p>
              <div className="flex justify-center space-x-2">
                <span className="text-2xl animate-bounce">🎭</span>
                <span className="text-2xl animate-bounce delay-100">🎵</span>
                <span className="text-2xl animate-bounce delay-200">🎬</span>
                <span className="text-2xl animate-bounce delay-300">🏆</span>
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-gradient-to-r from-red-100 to-pink-100 border-4 border-red-300 rounded-3xl p-8 mb-8 shadow-xl">
            <div className="text-center">
              <div className="text-6xl mb-4 animate-bounce">😱</div>
              <h3 className="text-2xl font-bold text-red-800 mb-3">
                Oops! Time Machine Glitch!
              </h3>
              <p className="text-lg text-red-700 mb-4">{error}</p>
              <p className="text-red-600 font-medium">
                🔧 Don't worry, even the best time machines need a tune-up
                sometimes!
              </p>
            </div>
          </div>
        )}

        {/* Results */}
        {historyData && !isLoading && (
          <div className="animate-fade-in">
            <HistoryTimeline
              data={historyData}
              date={`${selectedMonth}-${selectedDay}`}
            />
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-gray-800">
          <p className="text-gray-400">
            Built with ❤️ using Next.js and Tailwind CSS
          </p>
        </footer>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
