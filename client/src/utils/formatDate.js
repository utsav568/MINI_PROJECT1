export const formatDisplayDate = (dateInput) => {
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) return 'N/A';
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const formatDateInputValue = (dateInput = new Date()) => {
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) return '';
    return d.toISOString().slice(0, 10);
};

export const formatRelativeTime = (dateInput, now = new Date()) => {
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) return '';
    const diffSec = Math.floor((new Date(now).getTime() - d.getTime()) / 1000);
    if (diffSec < 60) return 'just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    return `${Math.floor(diffSec / 86400)}d ago`;
};
