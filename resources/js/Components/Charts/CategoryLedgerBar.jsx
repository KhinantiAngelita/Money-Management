const PALETTE = ['#0F6B5C', '#B3492B', '#B8862E', '#4C5B66', '#6E4C6B', '#6B7F4B'];

export default function CategoryLedgerBar({ data }) {
    const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, value]) => sum + Number(value), 0);

    return (
        <div>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-paper">
                {entries.map(([name, value], i) => (
                    <div
                        key={name}
                        style={{ width: `${(value / total) * 100}%`, backgroundColor: PALETTE[i % PALETTE.length] }}
                        title={name}
                    />
                ))}
            </div>

            <ul className="mt-4 space-y-2">
                {entries.map(([name, value], i) => (
                    <li key={name} className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: PALETTE[i % PALETTE.length] }} />
                            {name}
                        </span>
                        <span className="font-mono text-ink-soft">
                            {Math.round((value / total) * 100)}% · Rp {Number(value).toLocaleString('id-ID')}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}