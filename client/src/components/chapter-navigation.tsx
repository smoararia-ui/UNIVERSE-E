import { ChapterSection } from "@shared/schema";
import { Progress } from "@/components/ui/progress";
import { Play, PlayCircle, Circle } from "lucide-react";

interface ChapterNavigationProps {
  sections: ChapterSection[];
  currentSectionId: string;
  onSectionChange: (sectionId: string) => void;
  progress: number;
}

export function ChapterNavigation({ 
  sections, 
  currentSectionId, 
  onSectionChange, 
  progress 
}: ChapterNavigationProps) {
  const completedSections = sections.filter(s => s.completed).length;

  return (
    <nav className="w-80 bg-white shadow-sm h-screen sticky top-16 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Chapter: Nazism and the Rise of Hitler
        </h2>
        
        <div className="space-y-2">
          {sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => onSectionChange(section.id)}
              className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                currentSectionId === section.id
                  ? "bg-education-primary text-white"
                  : "hover:bg-gray-50 text-gray-700 hover:text-education-primary"
              }`}
            >
              {currentSectionId === section.id ? (
                <PlayCircle className="w-4 h-4 mr-3" />
              ) : (
                <Circle className="w-4 h-4 mr-3 text-gray-300" />
              )}
              <div className="flex-1 text-left">
                <span className={currentSectionId === section.id ? "font-medium" : ""}>
                  {section.title}
                </span>
              </div>
              <span className="text-xs ml-auto">{section.duration}</span>
            </button>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-education-primary mb-2">Chapter Progress</h3>
          <Progress value={progress} className="mb-2" />
          <p className="text-xs text-gray-600">
            {completedSections} of {sections.length} sections completed
          </p>
        </div>
      </div>
    </nav>
  );
}
