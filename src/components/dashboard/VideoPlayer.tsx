import React from "react";
import { Play, Pause, Volume2, Maximize, Settings } from "lucide-react";

interface VideoPlayerModalProps {
  title?: string;
}

export const VideoPlayer: React.FC<VideoPlayerModalProps> = ({
  title = "Зөвлөмж",
}) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(100);

  return (
    <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      </div>

      {/* Video Player */}
      <div className="relative bg-gray-200 aspect-video">
        {/* Video placeholder with DGTM branding */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
          <div className="text-center">
            <div className="text-6xl font-bold text-gray-500 mb-4">DGTM</div>
            <div className="text-gray-600 text-lg">Сургалтын видео</div>
          </div>
        </div>

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-300 hover:scale-110 shadow-lg">
            {isPlaying ? (
              <Pause className="w-8 h-8 text-gray-700" />
            ) : (
              <Play className="w-8 h-8 text-gray-700 ml-1" />
            )}
          </button>
        </div>

        {/* Video controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
          {/* Progress bar */}
          <div className="mb-4">
            <div className="w-full bg-white bg-opacity-30 rounded-full h-1">
              <div
                className="bg-white h-1 rounded-full transition-all duration-300"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>
          </div>

          {/* Control buttons */}
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="hover:text-blue-300 transition-colors">
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </button>
              <div className="flex items-center space-x-2">
                <Volume2 className="w-4 h-4" />
                <div className="w-16 bg-white bg-opacity-30 rounded-full h-1">
                  <div className="bg-white h-1 rounded-full w-3/4" />
                </div>
              </div>
              <span className="text-sm">1:14 / 5:47</span>
            </div>

            <div className="flex items-center space-x-3">
              <button className="hover:text-blue-300 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button className="hover:text-blue-300 transition-colors">
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
