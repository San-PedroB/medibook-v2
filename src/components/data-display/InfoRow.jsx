export default function InfoRow({ label, value, icon }) {
    return (
        <div className="flex items-start py-3 border-b border-gray-100 last:border-0">
            <dt className="w-1/3 text-sm font-medium text-gray-600 flex items-center gap-2">
                {icon && <span className="text-gray-400">{icon}</span>}
                {label}
            </dt>
            <dd className="w-2/3 text-sm text-gray-900">
                {value || <span className="text-gray-400">-</span>}
            </dd>
        </div>
    );
}
