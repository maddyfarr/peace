import { useState, useEffect } from "react";
import { api, type Insights } from "../lib/api";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";

const CATEGORY_COLORS: Record<string, string> = {
  Connection: '#C9A882',
  Creation: '#8B7355',
  Presence: '#A39382',
  Exploration: '#D4A574',
  Movement: '#9B8B76',
};

export default function InsightsPage() {
  const [insights, setInsights] = useState<Insights | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadInsights();
  }, []);
  
  async function loadInsights() {
    try {
      setLoading(true);
      const data = await api.getInsights();
      setInsights(data);
    } catch (error) {
      console.error('Error loading insights:', error);
    } finally {
      setLoading(false);
    }
  }
  
  if (loading) {
    return (
      <div className="px-6 pt-12 pb-6">
        <div className="text-center py-20 text-[#A39382]">Loading insights...</div>
      </div>
    );
  }
  
  if (!insights || insights.totalMoments === 0) {
    return (
      <div className="px-6 pt-12 pb-6">
        <h1 className="text-2xl font-semibold text-[#4A4032] mb-8">Insights</h1>
        <div className="bg-[#F5EFE7] rounded-2xl p-8 text-center">
          <p className="text-[#8B7355] text-lg mb-2">No moments yet</p>
          <p className="text-[#A39382] text-sm">
            Start capturing meaningful moments to see your patterns
          </p>
        </div>
      </div>
    );
  }
  
  // Transform data for chart
  const categoryData = Object.entries(insights.categoryCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
  
  const feelingData = Object.entries(insights.feelingCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5); // Top 5 feelings
  
  return (
    <div className="px-6 pt-12 pb-6">
      <h1 className="text-2xl font-semibold text-[#4A4032] mb-2">Insights</h1>
      <p className="text-[#8B7355] text-sm mb-8">Last 30 days</p>
      
      {/* Total Moments */}
      <div className="bg-white rounded-2xl p-6 border border-[#E8E4DF] mb-6">
        <p className="text-sm text-[#8B7355] mb-1">Meaningful moments captured</p>
        <p className="text-4xl font-semibold text-[#4A4032]">{insights.totalMoments}</p>
      </div>
      
      {/* Category Breakdown */}
      <div className="bg-white rounded-2xl p-6 border border-[#E8E4DF] mb-6">
        <h2 className="text-lg font-medium text-[#4A4032] mb-4">
          Your most meaningful moments came from
        </h2>
        
        <div className="space-y-4 mb-6">
          {categoryData.map((item) => (
            <div key={item.name}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[#4A4032] font-medium">{item.name}</span>
                <span className="text-[#8B7355] font-semibold">{item.value}</span>
              </div>
              <div className="h-2 bg-[#F5EFE7] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${(item.value / insights.totalMoments) * 100}%`,
                    backgroundColor: CATEGORY_COLORS[item.name] || '#C9A882',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        
        {/* Bar Chart */}
        <div className="h-48 -mx-2 mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData}>
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#8B7355', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: '#8B7355', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {categoryData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={CATEGORY_COLORS[entry.name] || '#C9A882'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Top Feelings */}
      <div className="bg-white rounded-2xl p-6 border border-[#E8E4DF] mb-6">
        <h2 className="text-lg font-medium text-[#4A4032] mb-4">
          How you felt most often
        </h2>
        <div className="space-y-3">
          {feelingData.map((item, index) => (
            <div key={item.name} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F5EFE7] flex items-center justify-center text-[#8B7355] font-medium text-sm">
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="text-[#4A4032] font-medium">{item.name}</p>
              </div>
              <span className="text-[#8B7355] font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Category Top Feelings */}
      {Object.keys(insights.categoryTopFeelings).length > 0 && (
        <div className="bg-[#F5EFE7] rounded-2xl p-6">
          <h2 className="text-lg font-medium text-[#4A4032] mb-4">
            Activities most associated with feeling
          </h2>
          <div className="space-y-2">
            {Object.entries(insights.categoryTopFeelings).map(([category, feeling]) => (
              <div key={category} className="flex items-center justify-between">
                <span className="text-[#4A4032]">{category}</span>
                <span className="text-[#8B7355] font-medium italic">{feeling}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
