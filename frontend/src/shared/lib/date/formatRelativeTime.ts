const relativeTime = new Intl.RelativeTimeFormat("en", {
    numeric: "always",
    style: "short",
});

export default function formatRelativeTime(value: string) {
    const minutes = Math.trunc((Date.parse(value) - Date.now()) / 60_000);
    const age = Math.abs(minutes);

    if (age < 1) return "Just now";
    if (age < 60) return relativeTime.format(minutes, "minute");
    if (age < 1_440) return relativeTime.format(Math.trunc(minutes / 60), "hour");

    return relativeTime.format(Math.trunc(minutes / 1_440), "day");
}