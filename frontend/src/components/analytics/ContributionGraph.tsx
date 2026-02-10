import React from 'react';

interface ContributionGraphProps {
    data: Record<string, number>;
    streak?: number;
    xp?: number;
}

export const ContributionGraph: React.FC<ContributionGraphProps> = ({ data, streak = 0, xp = 0 }) => {
    // Generate dates for the last 52 weeks
    const today = new Date();
    const weeks = 52;
    const days = 7;

    // Create a 2D array of contribution intensities
    const contributionGrid = Array.from({ length: weeks }).map((_, w) => {
        return Array.from({ length: days }).map((_, d) => {
            const date = new Date(today);
            // Calculate date for this cell: back from today
            // w = 0 is 51 weeks ago, w = 51 is current week
            const daysOffset = ((weeks - 1 - w) * 7) + (6 - d);
            date.setDate(today.getDate() - daysOffset);

            const dateStr = date.toISOString().split('T')[0];
            const count = data[dateStr] || 0;

            // Map count to intensity (0-4)
            let intensity = 0;
            if (count > 0 && count < 3) intensity = 1;
            else if (count >= 3 && count < 6) intensity = 2;
            else if (count >= 6 && count < 10) intensity = 3;
            else if (count >= 10) intensity = 4;

            return { intensity, count, date: dateStr };
        });
    });

    return (
        <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-primary)] p-8 space-y-6 shadow-soft">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-[var(--text-primary)]">Learning Activity</h3>
                <div className="flex items-center gap-3 text-[10px] text-[var(--text-tertiary)] font-black uppercase tracking-widest">
                    <span>Less</span>
                    <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-sm bg-[var(--bg-tertiary)]"></div>
                        <div className="w-3 h-3 rounded-sm bg-[var(--text-primary)]/20"></div>
                        <div className="w-3 h-3 rounded-sm bg-[var(--text-primary)]/40"></div>
                        <div className="w-3 h-3 rounded-sm bg-[var(--text-primary)]/70"></div>
                        <div className="w-3 h-3 rounded-sm bg-[var(--text-primary)]"></div>
                    </div>
                    <span>More</span>
                </div>
            </div>

            <div className="flex gap-1 overflow-x-auto pb-4 scrollbar-hide">
                {contributionGrid.map((week, w) => (
                    <div key={w} className="flex flex-col gap-1 flex-shrink-0">
                        {week.map((day, d) => {
                            const colors = [
                                'bg-[var(--bg-tertiary)] border border-[var(--border-primary)]',
                                'bg-[var(--text-primary)]/20',
                                'bg-[var(--text-primary)]/40',
                                'bg-[var(--text-primary)]/70',
                                'bg-[var(--text-primary)] shadow-sm'
                            ];

                            return (
                                <div
                                    key={d}
                                    className={`w-3 h-3 rounded-sm transition-all hover:scale-125 cursor-help ${colors[day.intensity]}`}
                                    title={`${day.count > 0 ? day.count + ' lessons' : 'No activity'} on ${day.date}`}
                                />
                            );
                        })}
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-[var(--border-secondary)]">
                <div className="flex gap-12">
                    <div>
                        <p className="text-3xl font-black text-[var(--text-primary)]">{streak}</p>
                        <p className="text-[10px] font-black text-[var(--text-tertiary)] uppercase tracking-widest leading-none mt-1">Daily Streak</p>
                    </div>
                    <div>
                        <p className="text-3xl font-black text-[var(--text-primary)]">{xp.toLocaleString()}</p>
                        <p className="text-[10px] font-black text-[var(--text-tertiary)] uppercase tracking-widest leading-none mt-1">Total XP</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs font-black text-[var(--text-primary)] uppercase tracking-widest">Elite Performance</p>
                    <p className="text-[10px] text-[var(--text-tertiary)] font-bold mt-1">Consistent daily progress detected.</p>
                </div>
            </div>
        </div>
    );
};
