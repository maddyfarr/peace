import { useState, useEffect } from "react";
import { api, type Moment } from "../lib/api";
import { format, parseISO } from "date-fns";
import { Heart } from "lucide-react";

export default function Timeline() {
  const [moments, setMoments] = useState<Moment[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadMoments();
  }, []);
  
  async function loadMoments() {
    try {
      setLoading(true);
      const data = await api.getMoments();
      setMoments(data);
    } catch (error) {
      console.error('Error loading moments:', error);
    } finally {
      setLoading(false);
    }
  }
  
  // Group moments by date
  const momentsByDate = moments.reduce((acc, moment) => {
    const date = format(parseISO(moment.timestamp), 'yyyy-MM-dd');
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(moment);
    return acc;
  }, {} as Record<string, Moment[]>);
  
  const dates = Object.keys(momentsByDate).sort((a, b) => b.localeCompare(a));
  
  if (loading) {
    return (
      <div className="px-6 pt-12 pb-6">
        <div className="text-center py-20 text-[#A39382]">Loading timeline...</div>
      </div>
    );
  }
  
  if (moments.length === 0) {
    return (
      <div className="px-6 pt-12 pb-6">
        <h1 className="text-2xl font-semibold text-[#4A4032] mb-8">Timeline</h1>
        <div className="bg-[#F5EFE7] rounded-2xl p-8 text-center">
          <p className="text-[#8B7355] text-lg mb-2">Your journal is empty</p>
          <p className="text-[#A39382] text-sm">
            Start capturing moments to build your timeline
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="px-6 pt-12 pb-6">
      <h1 className="text-2xl font-semibold text-[#4A4032] mb-2">Timeline</h1>
      <p className="text-[#8B7355] text-sm mb-8">Your reflection journal</p>
      
      <div className="space-y-8">
        {dates.map((date) => {
          const dateMoments = momentsByDate[date];
          const dateObj = parseISO(date);
          
          return (
            <div key={date}>
              {/* Date Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-shrink-0">
                  <div className="text-center">
                    <p className="text-sm text-[#8B7355] font-medium">
                      {format(dateObj, 'MMM')}
                    </p>
                    <p className="text-2xl font-semibold text-[#4A4032]">
                      {format(dateObj, 'd')}
                    </p>
                  </div>
                </div>
                <div className="flex-1 h-px bg-[#E8E4DF]" />
                <p className="text-sm text-[#A39382]">
                  {format(dateObj, 'EEEE')}
                </p>
              </div>
              
              {/* Moments for this date */}
              <div className="space-y-3 ml-12">
                {dateMoments.map((moment) => (
                  <div
                    key={moment.id}
                    className="bg-white rounded-2xl p-5 border border-[#E8E4DF] hover:border-[#C9A882] transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-[#4A4032] mb-1">
                          {moment.activity}
                        </h3>
                        <p className="text-sm text-[#A39382]">{moment.category}</p>
                      </div>
                      <Heart className="w-5 h-5 text-[#C9A882] flex-shrink-0" />
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs bg-[#F5EFE7] text-[#8B7355] px-3 py-1 rounded-full font-medium">
                        Felt: {moment.feeling}
                      </span>
                      <span className="text-xs text-[#C4B5A0]">
                        {format(parseISO(moment.timestamp), 'h:mm a')}
                      </span>
                    </div>
                    
                    {moment.note && (
                      <div className="bg-[#FAF8F6] rounded-xl p-3 border-l-2 border-[#C9A882]">
                        <p className="text-sm text-[#6B5D4F] italic">
                          "{moment.note}"
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Reflection note at bottom */}
      <div className="mt-12 bg-white rounded-2xl p-6 border border-[#E8E4DF]">
        <p className="text-center text-[#8B7355] italic text-sm">
          These are the moments that made your life rich and meaningful
        </p>
      </div>
    </div>
  );
}
