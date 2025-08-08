import { TimelineEvent } from "@shared/schema";

interface TimelineProps {
  events: TimelineEvent[];
}

const colorClasses = {
  red: "bg-red-500",
  orange: "bg-orange-500", 
  yellow: "bg-yellow-500",
  blue: "bg-blue-500",
  green: "bg-green-500",
};

const bgColorClasses = {
  red: "bg-red-50",
  orange: "bg-orange-50",
  yellow: "bg-yellow-50", 
  blue: "bg-blue-50",
  green: "bg-green-50",
};

const textColorClasses = {
  red: "text-red-800",
  orange: "text-orange-800",
  yellow: "text-yellow-800",
  blue: "text-blue-800", 
  green: "text-green-800",
};

const descColorClasses = {
  red: "text-red-700",
  orange: "text-orange-700",
  yellow: "text-yellow-700",
  blue: "text-blue-700",
  green: "text-green-700",
};

export function Timeline({ events }: TimelineProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        Interactive Timeline: Key Events (1919-1933)
      </h2>
      
      <div className="relative timeline-line pl-10">
        {events.map((event, index) => (
          <div key={event.year} className={index < events.length - 1 ? "mb-8" : ""}>
            <div className={`absolute left-0 w-8 h-8 ${colorClasses[event.color as keyof typeof colorClasses]} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
              {event.year}
            </div>
            <div className={`${bgColorClasses[event.color as keyof typeof bgColorClasses]} rounded-lg p-4 ml-4`}>
              <h3 className={`font-semibold ${textColorClasses[event.color as keyof typeof textColorClasses]} mb-2`}>
                {event.title}
              </h3>
              <p className={`${descColorClasses[event.color as keyof typeof descColorClasses]} text-sm`}>
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
