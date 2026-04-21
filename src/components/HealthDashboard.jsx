import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertCircle, CheckCircle, BarChart3 } from 'lucide-react';

const HealthDashboard = ({ logs }) => {
  const recentLogs = logs.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<TrendingUp className="text-primary" />} label="Avg Score" value="84%" trend="+5.2%" />
        <StatCard icon={<BarChart3 className="text-secondary" />} label="Logs Today" value={logs.length} trend="Daily" />
        <StatCard icon={<CheckCircle className="text-success" />} label="Goal Progress" value="62%" trend="+12%" />
        <StatCard icon={<AlertCircle className="text-error" />} label="Missed Meals" value="1" trend="Last 7d" />
      </div>

      <div className="card glass">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <BarChart3 size={20} className="text-primary" /> Recent History
        </h3>
        <div className="space-y-4">
          {recentLogs.length > 0 ? (
            recentLogs.map((log, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/40 rounded-xl border border-white/50">
                <div>
                  <p className="font-bold text-sm">{log.recommendation.mealName}</p>
                  <p className="text-xs text-text-muted">{new Date(log.timestamp).toLocaleTimeString()} • {log.input.mood}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-primary">{log.recommendation.score}%</span>
                  <p className="text-[10px] text-text-muted">Match</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-text-muted py-8 italic">No logs yet. Get your first recommendation!</p>
          )}
        </div>
      </div>
      
      <div className="card glass bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/10">
        <h3 className="font-bold mb-2">💡 Smart Insight</h3>
        <p className="text-sm text-text-muted leading-relaxed">
          {logs.length > 2 
            ? (() => {
                const stressedLogs = logs.filter(l => l.input.mood === 'Stressed');
                if (stressedLogs.length > 0) {
                  return `We've noticed you tend to seek recommendations when 'Stressed'. Your AI suggestions are currently focused on magnesium-rich foods to help lower cortisol levels. Keep it up!`;
                }
                const highActivity = logs.filter(l => l.input.activityLevel === 'High');
                if (highActivity.length > 1) {
                  return `Based on your high activity levels, NutriGuide is prioritizing complex carbohydrates and protein recovery. You're currently hitting 85% of your optimal recovery window.`;
                }
                return "Your eating habits are stabilizing! You're consistently choosing meals that align with your 'Maintain' goal.";
              })()
            : "Complete 3 more logs to unlock personalized behavior patterns and habit suggestions."}
        </p>
      </div>

    </div>
  );
};

const StatCard = ({ icon, label, value, trend }) => (
  <div className="card glass p-4 flex flex-col gap-1 border border-white/40">
    <div className="flex justify-between items-start">
      <div className="bg-white/50 p-2 rounded-lg">{icon}</div>
      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${trend.startsWith('+') ? 'bg-success/10 text-success' : 'bg-secondary/10 text-secondary'}`}>
        {trend}
      </span>
    </div>
    <span className="text-2xl font-black mt-2">{value}</span>
    <span className="text-xs text-text-muted font-medium">{label}</span>
  </div>
);

export default HealthDashboard;
