import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { api, type Moment } from "../lib/api";
import { MOODS } from "../lib/constants";
import { Sparkles, LogOut } from "lucide-react";
import { format } from "date-fns";
import { useAuth } from "../lib/AuthContext";
import { toast } from "sonner";

export default function Home() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [todayMoments, setTodayMoments] = useState<Moment[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  
  const today = format(new Date(), 'yyyy-MM-dd');
  
  useEffect(() => {
    loadData();
  }, []);
  
  async function loadData() {
    try {
      setLoading(true);
      
      // Load today's mood
      const mood = await api.getMood(today);
      if (mood) {
        setSelectedMood(mood.mood);
      }
      
      // Load all moments and filter for today
      const moments = await api.getMoments();
      const todaysMoments = moments.filter(m => 
        format(new Date(m.timestamp), 'yyyy-MM-dd') === today
      );
      setTodayMoments(todaysMoments);
    } catch (error) {
      console.error('Error loading home data:', error);
      toast.error('Failed to load data. Please refresh.');
    } finally {
      setLoading(false);
    }
  }
  
  async function handleMoodSelect(mood: string) {
    setSelectedMood(mood);
    try {
      await api.saveMood(today, mood);
      toast.success('Mood saved!');
    } catch (error) {
      console.error('Error saving mood:', error);
      toast.error('Failed to save mood. Please try again.');
    }
  }
  
  async function handleSignOut() {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
      toast.error('Failed to sign out. Please try again.');
    }
  }
  
  return (
    <div className="px-6 pt-12 pb-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#C9A882]" />
            <h1 className="text-2xl font-semibold text-[#4A4032]">Rich Days</h1>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-[#8B7355] hover:text-[#6B5D4F] transition-colors"
            title="Sign out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
        <p className="text-[#8B7355] text-sm">
          Welcome back, {user?.name || user?.email?.split('@')[0]}
        </p>
      </div>
      
      {/* Mood Selection */}
      <div className="mb-10">
        <h2 className="text-lg font-medium text-[#4A4032] mb-4">Today felt…</h2>
        <div className="flex gap-3">
          {MOODS.map((mood) => (
            <button
              key={mood}
              onClick={() => handleMoodSelect(mood)}
              className={`flex-1 py-3 px-4 rounded-2xl font-medium transition-all ${
                selectedMood === mood
                  ? 'bg-[#C9A882] text-white shadow-md'
                  : 'bg-white text-[#8B7355] border border-[#E8E4DF] hover:border-[#C9A882]'
              }`}
            >
              {mood}
            </button>
          ))}
        </div>
      </div>
      
      {/* Today's Moments */}
      <div className="mb-8">
        <h2 className="text-lg font-medium text-[#4A4032] mb-4">
          Meaningful moments today
        </h2>
        
        {loading ? (
          <div className="text-center py-8 text-[#A39382]">Loading...</div>
        ) : todayMoments.length > 0 ? (
          <div className="space-y-3">
            {todayMoments.map((moment) => (
              <div
                key={moment.id}
                className="bg-white rounded-2xl p-4 border border-[#E8E4DF]"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-[#4A4032]">{moment.activity}</p>
                    <p className="text-sm text-[#A39382]">{moment.category}</p>
                  </div>
                  <span className="text-xs bg-[#F5EFE7] text-[#8B7355] px-3 py-1 rounded-full">
                    {moment.feeling}
                  </span>
                </div>
                {moment.note && (
                  <p className="text-sm text-[#6B5D4F] italic">"{moment.note}"</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#F5EFE7] rounded-2xl p-6 text-center">
            <p className="text-[#8B7355] mb-4">No moments captured yet today</p>
            <Link
              to="/add"
              className="inline-block bg-[#C9A882] text-white px-6 py-2 rounded-xl font-medium hover:bg-[#B89770] transition-colors"
            >
              Add your first moment
            </Link>
          </div>
        )}
      </div>
      
      {/* Add Moment Button */}
      <Link
        to="/add"
        className="block w-full bg-[#8B7355] text-white py-4 rounded-2xl font-medium text-center hover:bg-[#6B5D4F] transition-colors shadow-md"
      >
        + Add a meaningful moment
      </Link>
      
      {/* Reflection Prompt */}
      <div className="mt-8 bg-white rounded-2xl p-6 border border-[#E8E4DF]">
        <p className="text-center text-[#8B7355] italic">
          "What made today meaningful?"
        </p>
      </div>
    </div>
  );
}