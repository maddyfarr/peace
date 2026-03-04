import { useState } from "react";
import { useNavigate } from "react-router";
import { api } from "../lib/api";
import { CATEGORIES, FEELINGS } from "../lib/constants";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function AddMoment() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedActivity, setSelectedActivity] = useState<string>("");
  const [selectedFeeling, setSelectedFeeling] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [saving, setSaving] = useState(false);
  
  const availableActivities = CATEGORIES.find(c => c.name === selectedCategory)?.activities || [];
  
  async function handleSave() {
    if (!selectedCategory || !selectedActivity || !selectedFeeling) {
      toast.error('Please select a category, activity, and feeling');
      return;
    }
    
    try {
      setSaving(true);
      await api.createMoment({
        category: selectedCategory,
        activity: selectedActivity,
        feeling: selectedFeeling,
        note,
        timestamp: new Date().toISOString(),
      });
      
      toast.success('Moment saved! 🎉');
      navigate('/');
    } catch (error) {
      console.error('Error saving moment:', error);
      toast.error('Failed to save moment. Please try again.');
    } finally {
      setSaving(false);
    }
  }
  
  return (
    <div className="px-6 pt-8 pb-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-[#F5EFE7] rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#8B7355]" />
        </button>
        <h1 className="text-2xl font-semibold text-[#4A4032]">What happened?</h1>
      </div>
      
      {/* Category Selection */}
      <div className="mb-8">
        <h2 className="text-sm font-medium text-[#8B7355] mb-3">Category</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category.name}
              onClick={() => {
                setSelectedCategory(category.name);
                setSelectedActivity(""); // Reset activity when category changes
              }}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${
                selectedCategory === category.name
                  ? 'bg-[#8B7355] text-white shadow-md'
                  : 'bg-white text-[#8B7355] border border-[#E8E4DF] hover:border-[#8B7355]'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* Activity Selection */}
      {selectedCategory && (
        <div className="mb-8">
          <h2 className="text-sm font-medium text-[#8B7355] mb-3">Activity</h2>
          <div className="flex flex-wrap gap-2">
            {availableActivities.map((activity) => (
              <button
                key={activity}
                onClick={() => setSelectedActivity(activity)}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  selectedActivity === activity
                    ? 'bg-[#C9A882] text-white shadow-md'
                    : 'bg-white text-[#8B7355] border border-[#E8E4DF] hover:border-[#C9A882]'
                }`}
              >
                {activity}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Feeling Selection */}
      {selectedActivity && (
        <div className="mb-8">
          <h2 className="text-sm font-medium text-[#8B7355] mb-3">How did this feel?</h2>
          <div className="flex flex-wrap gap-2">
            {FEELINGS.map((feeling) => (
              <button
                key={feeling}
                onClick={() => setSelectedFeeling(feeling)}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  selectedFeeling === feeling
                    ? 'bg-[#8B7355] text-white shadow-md'
                    : 'bg-white text-[#8B7355] border border-[#E8E4DF] hover:border-[#8B7355]'
                }`}
              >
                {feeling}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Note */}
      {selectedFeeling && (
        <div className="mb-8">
          <h2 className="text-sm font-medium text-[#8B7355] mb-3">
            One thought from this moment (optional)
          </h2>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What made this special..."
            className="w-full bg-white border border-[#E8E4DF] rounded-2xl p-4 text-[#4A4032] placeholder:text-[#C4B5A0] focus:outline-none focus:border-[#8B7355] resize-none"
            rows={4}
          />
        </div>
      )}
      
      {/* Save Button */}
      {selectedFeeling && (
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-[#8B7355] text-white py-4 rounded-2xl font-medium hover:bg-[#6B5D4F] transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? 'Saving...' : 'Save moment'}
        </button>
      )}
    </div>
  );
}