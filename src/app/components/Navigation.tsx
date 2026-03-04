import { Link, useLocation } from "react-router";
import { Home, Plus, BarChart3, BookOpen } from "lucide-react";

export default function Navigation() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/add', icon: Plus, label: 'Add' },
    { path: '/insights', icon: BarChart3, label: 'Insights' },
    { path: '/timeline', icon: BookOpen, label: 'Timeline' },
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E8E4DF] shadow-lg">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-around py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                  isActive 
                    ? 'text-[#8B7355] bg-[#F5EFE7]' 
                    : 'text-[#A39382] hover:text-[#8B7355]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
