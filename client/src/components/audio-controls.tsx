import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useSpeechSynthesis } from "@/hooks/use-speech-synthesis";
import { Settings, Play, Pause, Volume2 } from "lucide-react";

interface AudioControlsProps {
  currentSection: string;
  isNarrating: boolean;
  onPlayPause: () => void;
  onSpeedChange: (speed: number) => void;
  currentTime?: number;
  totalTime?: number;
}

export function AudioControls({ 
  currentSection, 
  isNarrating, 
  onPlayPause, 
  onSpeedChange,
  currentTime = 0,
  totalTime = 100
}: AudioControlsProps) {
  const progress = totalTime > 0 ? (currentTime / totalTime) * 100 : 0;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Audio Player Status */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 flex items-center justify-between">
        <div className="flex items-center">
          <div className="bg-education-primary text-white rounded-full w-10 h-10 flex items-center justify-center mr-4">
            <Volume2 className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-education-primary">
              {isNarrating ? "AI Voice Narrator Active" : "AI Voice Narrator Ready"}
            </p>
            <p className="text-sm text-gray-600">
              {isNarrating ? `Currently reading: ${currentSection}` : `Ready to read: ${currentSection}`}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span>{formatTime(currentTime)}</span>
          <Progress value={progress} className="w-32" />
          <span>{formatTime(totalTime)}</span>
        </div>
      </div>

      {/* Header Audio Controls */}
      <div className="bg-gray-100 rounded-lg p-2 flex items-center space-x-2">
        <Button
          onClick={onPlayPause}
          size="sm"
          className="bg-education-primary hover:bg-education-secondary text-white rounded-full w-8 h-8 p-0"
        >
          {isNarrating ? (
            <Pause className="h-3 w-3" />
          ) : (
            <Play className="h-3 w-3" />
          )}
        </Button>
        
        <Select onValueChange={(value) => onSpeedChange(parseFloat(value))}>
          <SelectTrigger className="w-16 h-8 text-xs bg-transparent border-none">
            <SelectValue placeholder="1x" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0.5">0.5x</SelectItem>
            <SelectItem value="0.75">0.75x</SelectItem>
            <SelectItem value="1">1x</SelectItem>
            <SelectItem value="1.25">1.25x</SelectItem>
            <SelectItem value="1.5">1.5x</SelectItem>
            <SelectItem value="2">2x</SelectItem>
          </SelectContent>
        </Select>
        
        <Button variant="ghost" size="sm" className="w-8 h-8 p-0 text-gray-500 hover:text-education-primary">
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </>
  );
}
