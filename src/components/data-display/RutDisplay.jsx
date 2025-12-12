import { formatRut } from '../../utils/rutUtils';

export default function RutDisplay({ value }) {
    if (!value) return <span className="text-gray-400">-</span>;

    const formatted = formatRut(value);

    return (
        <span className="text-gray-700">
            {formatted}
        </span>
    );
}
