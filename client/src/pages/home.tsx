import { useState, useEffect } from "react";
import { LoadingScreen } from "@/components/loading-screen";
import { AudioControls } from "@/components/audio-controls";
import { ChapterNavigation } from "@/components/chapter-navigation";
import { Timeline } from "@/components/timeline";
import { VocabularySection } from "@/components/vocabulary-section";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";
import { chapterData } from "@/data/chapter-content";
import { useSpeechSynthesis } from "@/hooks/use-speech-synthesis";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentSectionId, setCurrentSectionId] = useState("introduction");
  const [speechRate, setSpeechRate] = useState(1);
  
  const currentSection = chapterData.sections.find(s => s.id === currentSectionId);
  const currentSectionIndex = chapterData.sections.findIndex(s => s.id === currentSectionId);
  const progress = ((currentSectionIndex + 1) / chapterData.sections.length) * 100;

  const {
    isSupported,
    isPlaying,
    currentTime,
    totalTime,
    speak,
    pause,
    resume,
    stop,
  } = useSpeechSynthesis({
    rate: speechRate,
  });

  const handlePlayPause = () => {
    if (!currentSection) return;

    if (isPlaying) {
      pause();
    } else {
      if (currentTime > 0) {
        resume();
      } else {
        speak(currentSection.content);
      }
    }
  };

  const handleSectionChange = (sectionId: string) => {
    stop(); // Stop current narration when switching sections
    setCurrentSectionId(sectionId);
  };

  const handleNextSection = () => {
    if (currentSectionIndex < chapterData.sections.length - 1) {
      const nextSection = chapterData.sections[currentSectionIndex + 1];
      handleSectionChange(nextSection.id);
    }
  };

  const handlePreviousSection = () => {
    if (currentSectionIndex > 0) {
      const prevSection = chapterData.sections[currentSectionIndex - 1];
      handleSectionChange(prevSection.id);
    }
  };

  const handleTermClick = (term: string) => {
    const termData = chapterData.vocabulary.find(v => v.term === term);
    if (termData) {
      speak(`${termData.term}: ${termData.definition}`);
    }
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  if (!isSupported) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Speech Synthesis Not Supported
          </h1>
          <p className="text-gray-600">
            Your browser doesn't support text-to-speech functionality. 
            Please use a modern browser like Chrome, Firefox, or Safari.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-education-primary">AI Learning Platform</h1>
              </div>
              <div className="ml-8">
                <p className="text-sm text-gray-600">NCERT Class 9 History</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <AudioControls
                currentSection={currentSection?.title || ""}
                isNarrating={isPlaying}
                onPlayPause={handlePlayPause}
                onSpeedChange={setSpeechRate}
                currentTime={currentTime}
                totalTime={totalTime}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <ChapterNavigation
          sections={chapterData.sections}
          currentSectionId={currentSectionId}
          onSectionChange={handleSectionChange}
          progress={progress}
        />

        {/* Main Content */}
        <main className="flex-1 p-8">
          <AudioControls
            currentSection={currentSection?.title || ""}
            isNarrating={isPlaying}
            onPlayPause={handlePlayPause}
            onSpeedChange={setSpeechRate}
            currentTime={currentTime}
            totalTime={totalTime}
          />

          {/* Section Content */}
          {currentSection && (
            <section className="animate-fadeIn">
              <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
                <div className="flex items-center mb-6">
                  <div className="bg-education-primary text-white rounded-full w-8 h-8 flex items-center justify-center mr-4">
                    <span className="font-bold">{currentSectionIndex + 1}</span>
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900">{currentSection.title}</h1>
                </div>
                
                {/* Hero Image */}
                <div className="mb-8">
                  <img 
                    src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400" 
                    alt="Historical documents and maps from 1920s Germany" 
                    className="w-full h-64 object-cover rounded-lg shadow-md"
                  />
                </div>

                {currentSectionId === "introduction" && (
                  <div className="bg-amber-50 border-l-4 border-amber-400 p-6 mb-6">
                    <div className="flex items-start">
                      <Lightbulb className="text-amber-400 mt-1 mr-3 h-5 w-5" />
                      <div>
                        <h3 className="font-semibold text-amber-800 mb-2">Learning Objectives</h3>
                        <ul className="text-amber-700 space-y-1 text-sm">
                          <li>• Understand the historical context of Germany after World War I</li>
                          <li>• Learn about the rise of Adolf Hitler and the Nazi Party</li>
                          <li>• Analyze the factors that led to Nazi control of Germany</li>
                          <li>• Examine the impact of Nazi ideology on German society</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                <div className="prose max-w-none">
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {currentSection.content}
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-6 border-t mt-8">
                  <Button
                    variant="ghost"
                    onClick={handlePreviousSection}
                    disabled={currentSectionIndex === 0}
                    className="flex items-center"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous Section
                  </Button>
                  <Button
                    onClick={handleNextSection}
                    disabled={currentSectionIndex === chapterData.sections.length - 1}
                    className="bg-education-primary hover:bg-education-secondary text-white flex items-center"
                  >
                    Next: {currentSectionIndex < chapterData.sections.length - 1 
                      ? chapterData.sections[currentSectionIndex + 1].title 
                      : "Complete"
                    }
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

              {/* Timeline and Vocabulary for Introduction section */}
              {currentSectionId === "introduction" && (
                <>
                  <Timeline events={chapterData.timeline} />
                  <VocabularySection 
                    terms={chapterData.vocabulary} 
                    onTermClick={handleTermClick}
                  />
                </>
              )}
            </section>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-lg font-semibold mb-2">AI Learning Platform</p>
            <p className="text-gray-300 mb-4">Educational content powered by artificial intelligence</p>
            <div className="flex justify-center items-center space-x-2 text-accent">
              <i className="fas fa-graduation-cap"></i>
              <span className="font-semibold">Created by Eshan Ali</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
