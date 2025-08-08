import { VocabularyTerm } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";

interface VocabularySectionProps {
  terms: VocabularyTerm[];
  onTermClick?: (term: string) => void;
}

export function VocabularySection({ terms, onTermClick }: VocabularySectionProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Key Vocabulary</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {terms.map((term) => (
          <Card
            key={term.term}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onTermClick?.(term.term)}
          >
            <CardContent className="p-4">
              <h3 className="font-semibold text-education-primary mb-2">
                {term.term}
              </h3>
              <p className="text-sm text-gray-600">
                {term.definition}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
