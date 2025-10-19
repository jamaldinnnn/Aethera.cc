import { useState, useRef, useEffect } from 'react';
import { Button } from './button';
import { Slider } from './slider';
import { Play, Pause, Loader2 } from 'lucide-react';

interface AudioPlayerProps {
  title: string;
  audioUrl?: string;
}

export function AudioPlayer({ title, audioUrl }: AudioPlayerProps) {
  const [duration, setDuration] = useState('0:00');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [isBuffering, setIsBuffering] = useState(false);
  const [buffered, setBuffered] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlayPause = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          setIsBuffering(true);
          await audioRef.current.play();
          setIsPlaying(true);
          setIsBuffering(false);
        } catch (error) {
          console.error("Error playing audio:", error);
          setIsBuffering(false);
        }
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
      setCurrentTime(formatTime(current));
    }
  };

  const handleSliderChange = (value: number[]) => {
    if (audioRef.current) {
      const newTime = (value[0] / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(value[0]);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const handleLoadedMetadata = () => {
        if (audio.duration && !isNaN(audio.duration)) {
          setDuration(formatTime(audio.duration));
        }
      };

      const handleTimeUpdate = () => {
        if (audio.currentTime !== undefined && audio.duration && !isNaN(audio.duration)) {
          setCurrentTime(formatTime(audio.currentTime));
          setProgress((audio.currentTime / audio.duration) * 100);
        }
      };

      const handleProgress = () => {
        if (audio.buffered.length > 0 && audio.duration) {
          const bufferedPercent = (audio.buffered.end(0) / audio.duration) * 100;
          setBuffered(bufferedPercent);
        }
      };

      const handleWaiting = () => {
        setIsBuffering(true);
      };

      const handlePlaying = () => {
        setIsBuffering(false);
      };

      audio.addEventListener('loadedmetadata', handleLoadedMetadata);
      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('progress', handleProgress);
      audio.addEventListener('waiting', handleWaiting);
      audio.addEventListener('playing', handlePlaying);

      return () => {
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('progress', handleProgress);
        audio.removeEventListener('waiting', handleWaiting);
        audio.removeEventListener('playing', handlePlaying);
      };
    }
  }, [audioUrl]);

  const handleSeek = (newProgress: number[]) => {
    const audio = audioRef.current;
    if (audio && audio.duration && !isNaN(audio.duration)) {
      const newTime = (newProgress[0] / 100) * audio.duration;
      audio.currentTime = newTime;
      setProgress(newProgress[0]);
    }
  };

  return (
    <div className="bg-white p-3 rounded-lg shadow-sm">
      <h4 className="text-sm font-medium text-neutral-800 mb-2">{title}</h4>
      <div className="flex items-center">
        <Button 
          variant="default" 
          size="icon" 
          className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-white"
          onClick={togglePlayPause}
          disabled={isBuffering}
        >
          {isBuffering ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : isPlaying ? (
            <Pause className="h-3 w-3" />
          ) : (
            <Play className="h-3 w-3" />
          )}
        </Button>
        <div className="ml-3 flex-1">
          <Slider
            value={[progress]}
            max={100}
            step={1}
            onValueChange={handleSeek}
          />
          <div className="mt-1 flex justify-between text-xs text-neutral-500">
            <span>{currentTime}</span>
            <span>{duration}</span>
          </div>
        </div>
      </div>
      {audioUrl && (
        <audio ref={audioRef} src={audioUrl} preload="auto" />
      )}
    </div>
  );
}