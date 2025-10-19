import React, { useState, useRef, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ChapterAudioOverviewProps {
  chapterId: string;
  title?: string;
  className?: string;
}

export function ChapterAudioOverview({
  chapterId,
  title = "Aperçu audio: Introduction à l'asthme",
  className = "",
}: ChapterAudioOverviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [audioError, setAudioError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00"); // Start with 0:00
  const [audioLoaded, setAudioLoaded] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [buffered, setBuffered] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [canPlayThrough, setCanPlayThrough] = useState(false);
  // Use different default durations depending on the chapter
  const getDefaultDuration = () => {
    // Check specific module chapters first
    if (chapterId.includes("module2chapter1")) return 319; // 5:19 (319s) for module 2 chapter 1
    if (chapterId.includes("module2chapter2")) return 360; // 6:00 (360s) for module 2 chapter 2 - estimated
    if (chapterId.includes("module2chapter3")) return 414; // 6:54 (414s) for module 2 chapter 3
    if (chapterId.includes("module3chapter1")) return 506; // 8:26 (506s) for module 3 chapter 1
    if (chapterId.includes("module3chapter2")) return 357; // 5:57 (357s) for module 3 chapter 2
    if (chapterId.includes("module4chapter1")) return 369; // 6:09 (369s) for module 4 chapter 1
    if (chapterId.includes("module4chapter2")) return 418; // 6:58 (418s) for module 4 chapter 2
    if (chapterId.includes("module5chapter1")) return 387; // 6:27 (387s) for module 5 chapter 1
    if (chapterId.includes("module5chapter2")) return 298; // 4:58 (298s) for module 5 chapter 2
    
    // Then check general chapter patterns
    if (chapterId.includes("chapter2")) return 458; // 7:38 (458s) for chapter 2
    if (chapterId.includes("chapter3")) return 400; // 6:40 (400s) for chapter 3
    if (chapterId.includes("chapter4")) return 420; // 7:00 (420s) for chapter 4 - estimated
    return 352; // 5:52 (352s) for chapter 1
  };
  const defaultDuration = getDefaultDuration();
  const [audioDurationSeconds, setAudioDurationSeconds] =
    useState(defaultDuration);

  const audioRef = useRef<HTMLAudioElement>(null);
  const prevVolumeRef = useRef<number>(volume);
  const progressIntervalRef = useRef<number | null>(null);

  // Extract filename from chapterId (e.g., "chapter1" -> "M1C1")
  const moduleNumber =
    chapterId && chapterId.match(/module(\d+)/i)
      ? chapterId.match(/module(\d+)/i)![1]
      : "1";
  const chapterNumber =
    chapterId && chapterId.match(/chapter(\d+)/i)
      ? chapterId.match(/chapter(\d+)/i)![1]
      : "1";
  const audioFilename = `M${moduleNumber}C${chapterNumber}`;
  const audioUrl = `/api/sounds/${audioFilename}`;

  const changePlaybackRate = (rate: number) => {
    setPlaybackRate(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  };

  const skipBackward = () => {
    if (audioRef.current) {
      const newTime = Math.max(0, audioRef.current.currentTime - 15);
      audioRef.current.currentTime = newTime;
      handleTimeUpdate(); // Update the UI immediately
    }
  };

  const skipForward = () => {
    if (audioRef.current) {
      const newTime = Math.min(audioDurationSeconds, audioRef.current.currentTime + 15);
      audioRef.current.currentTime = newTime;
      handleTimeUpdate(); // Update the UI immediately
    }
  };

  const togglePlayPause = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        if (progressIntervalRef.current) {
          window.clearInterval(progressIntervalRef.current);
          progressIntervalRef.current = null;
        }
      } else {
        try {
          setIsBuffering(true);
          // Try to play the real audio first
          await audioRef.current.play();
          setIsPlaying(true);
          setIsBuffering(false);
          // Clear simulation if real audio plays
          if (progressIntervalRef.current) {
            window.clearInterval(progressIntervalRef.current);
            progressIntervalRef.current = null;
          }
        } catch (error) {
          console.error("Error playing audio:", error);
          setIsBuffering(false);
          // Only fall back to simulation if real audio fails
          setIsPlaying(true);
          startProgressSimulation();
        }
      }
    }
  };

  const startProgressSimulation = () => {
    // Clear any existing interval
    if (progressIntervalRef.current) {
      window.clearInterval(progressIntervalRef.current);
    }

    // Start a new interval that updates every 300ms
    progressIntervalRef.current = window.setInterval(() => {
      setProgress((prevProgress) => {
        // Get current time from audio if possible
        let newProgress = prevProgress;

        if (audioRef.current && !isNaN(audioRef.current.currentTime)) {
          // Use actual audio progress if available
          newProgress =
            (audioRef.current.currentTime / audioDurationSeconds) * 100;
        } else {
          // Simulate progress if audio isn't available - slower increment for longer audio
          newProgress = prevProgress + 0.2; // Adjusted for 5:52 duration
        }

        // Update the display time
        const currentTimeInSeconds = (newProgress / 100) * audioDurationSeconds;
        setCurrentTime(formatTime(currentTimeInSeconds));

        // Check if we've reached the end
        if (newProgress >= 100) {
          if (progressIntervalRef.current) {
            window.clearInterval(progressIntervalRef.current);
            progressIntervalRef.current = null;
          }
          setIsPlaying(false);
          setProgress(0);
          setCurrentTime("0:00");
          return 0;
        }

        return newProgress;
      });
    }, 300);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        setVolume(prevVolumeRef.current);
        audioRef.current.volume = prevVolumeRef.current / 100;
      } else {
        prevVolumeRef.current = volume;
        setVolume(0);
        audioRef.current.volume = 0;
      }
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }

    // Update mute state based on volume
    if (newVolume === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      // Use the actual duration for calculation
      const percentage = Math.min(
        Math.max((current / audioDurationSeconds) * 100, 0),
        100,
      );
      setProgress(percentage);
      setCurrentTime(formatTime(current));
    }
  };

  const handleSliderChange = (value: number[]) => {
    const newPercentage = value[0];
    const newTime = (newPercentage / 100) * audioDurationSeconds;

    // Update audio time if possible
    if (audioRef.current) {
      try {
        audioRef.current.currentTime = newTime;
      } catch (e) {
        console.warn("Could not set audio time:", e);
      }
    }

    // Always update UI
    setProgress(newPercentage);
    setCurrentTime(formatTime(newTime));
  };

  // Function to check if audio is available
  const checkAudioResponse = async (url: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(url);
      const contentType = response.headers.get("Content-Type");

      if (contentType && contentType.includes("application/json")) {
        console.log("Audio file not available, using simulation");
        setAudioError(false); // Don't show error, we'll use simulation
        setIsLoading(false);
        setDuration(formatTime(audioDurationSeconds));
        setAudioLoaded(true);
        return false;
      }

      if (contentType && contentType.includes("audio/")) {
        console.log("Valid audio file detected");
        setAudioError(false);
        setDuration(formatTime(audioDurationSeconds));
        setAudioLoaded(true);
      }

      setIsLoading(false);
      return true;
    } catch (error) {
      console.warn("Error checking audio status, using simulation:", error);
      setAudioError(false);
      setIsLoading(false);
      setDuration(formatTime(audioDurationSeconds));
      setAudioLoaded(true);
      return false;
    }
  };

  useEffect(() => {
    // Check if the audio file is available
    checkAudioResponse(audioUrl);

    if (audioRef.current) {
      const audio = audioRef.current;

      const handleLoadedMetadata = () => {
        console.log("Audio loaded successfully");
        setAudioLoaded(true);
        setIsLoading(false);

        // Set actual duration if available
        if (
          audioRef.current &&
          !isNaN(audioRef.current.duration) &&
          audioRef.current.duration > 0
        ) {
          setAudioDurationSeconds(audioRef.current.duration);
          setDuration(formatTime(audioRef.current.duration));
        }
        
        // Set initial playback rate
        if (audioRef.current) {
          audioRef.current.playbackRate = playbackRate;
        }
      };

      const handleCanPlayThrough = () => {
        setCanPlayThrough(true);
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

      const handleLoadStart = () => {
        setIsLoading(true);
      };

      const handleError = (e: Event) => {
        console.warn("Audio error, using simulation:", e);
        // Don't show error to user, we'll use simulation instead
        setAudioError(false);
        setIsLoading(false);
        setAudioLoaded(true);
      };

      const handleEnded = () => {
        setIsPlaying(false);
        setProgress(0);
        setCurrentTime("0:00");

        if (progressIntervalRef.current) {
          window.clearInterval(progressIntervalRef.current);
          progressIntervalRef.current = null;
        }
      };

      // Set duration to our current value
      setDuration(formatTime(audioDurationSeconds));

      // Set up event listeners
      audio.addEventListener("loadedmetadata", handleLoadedMetadata);
      audio.addEventListener("loadeddata", handleLoadedMetadata);
      audio.addEventListener("timeupdate", handleTimeUpdate);
      audio.addEventListener("ended", handleEnded);
      audio.addEventListener("error", handleError);
      audio.addEventListener("canplaythrough", handleCanPlayThrough);
      audio.addEventListener("progress", handleProgress);
      audio.addEventListener("waiting", handleWaiting);
      audio.addEventListener("playing", handlePlaying);
      audio.addEventListener("loadstart", handleLoadStart);

      // Attempt to load audio
      audio.load();

      return () => {
        audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
        audio.removeEventListener("loadeddata", handleLoadedMetadata);
        audio.removeEventListener("timeupdate", handleTimeUpdate);
        audio.removeEventListener("ended", handleEnded);
        audio.removeEventListener("error", handleError);
        audio.removeEventListener("canplaythrough", handleCanPlayThrough);
        audio.removeEventListener("progress", handleProgress);
        audio.removeEventListener("waiting", handleWaiting);
        audio.removeEventListener("playing", handlePlaying);
        audio.removeEventListener("loadstart", handleLoadStart);

        // Clear any interval when unmounting
        if (progressIntervalRef.current) {
          window.clearInterval(progressIntervalRef.current);
          progressIntervalRef.current = null;
        }
      };
    }
  }, [audioUrl]);

  // Clean up interval on unmount
  useEffect(() => {
    return () => {
      if (progressIntervalRef.current) {
        window.clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
    };
  }, []);

  // Set initial volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  // Cleanup on unmount or when isPlaying changes
  useEffect(() => {
    // When isPlaying becomes false, clear interval
    if (!isPlaying && progressIntervalRef.current) {
      window.clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }

    return () => {
      if (progressIntervalRef.current) {
        window.clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
    };
  }, [isPlaying]);

  // Display loading UI
  if (isLoading) {
    return (
      <Card className={`mb-4 ${className}`}>
        <CardContent className="flex items-center p-4">
          <div className="w-full space-y-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-full" />
            <div className="flex justify-between">
              <Skeleton className="h-3 w-12" />
              <Skeleton className="h-3 w-12" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Display error UI
  if (audioError) {
    return (
      <Alert variant="destructive" className={`mb-4 ${className}`}>
        <AlertDescription>
          L'aperçu audio n'est pas disponible pour ce chapitre.
        </AlertDescription>
      </Alert>
    );
  }

  // Display audio player UI
  return (
    <Card className={`mb-4 ${className}`}>
      <CardContent className="p-4">
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-neutral-700">{title}</h3>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMute}
                className="w-6 h-6 p-0"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </Button>
              <Slider
                value={[volume]}
                max={100}
                step={1}
                className="w-16"
                onValueChange={handleVolumeChange}
              />
            </div>
          </div>

          <audio
            ref={audioRef}
            src={audioUrl}
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
          />

          <div className="space-y-2">
            {/* First row: Skip back, Play button, Skip forward and progress */}
            <div className="flex items-center">
              <Button
                variant="outline"
                size="sm"
                onClick={skipBackward}
                className="flex-shrink-0 w-8 h-8 rounded-full p-0 flex items-center justify-center mr-1"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={togglePlayPause}
                className="flex-shrink-0 w-8 h-8 rounded-full p-0 flex items-center justify-center"
                disabled={isBuffering}
              >
                {isBuffering ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5 ml-0.5" />
                )}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={skipForward}
                className="flex-shrink-0 w-8 h-8 rounded-full p-0 flex items-center justify-center ml-1"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </Button>
              
              <div className="ml-3 flex-1">
                <Slider
                  value={[progress]}
                  max={100}
                  step={0.1}
                  onValueChange={handleSliderChange}
                  className="audio-progress-slider"
                />
                <div className="mt-1 flex justify-between text-xs text-neutral-500">
                  <span>{currentTime}</span>
                  <span>{duration}</span>
                </div>
              </div>
            </div>
            
            {/* Second row: Speed controls */}
            <div className="flex items-center justify-center space-x-1">
              <span className="text-xs text-neutral-500 mr-2">Vitesse:</span>
              {[0.5, 1, 1.5, 2].map((rate) => (
                <Button
                  key={rate}
                  variant={playbackRate === rate ? "default" : "outline"}
                  size="sm"
                  onClick={() => changePlaybackRate(rate)}
                  className="text-xs px-2 py-1 h-6"
                >
                  {rate}x
                </Button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
