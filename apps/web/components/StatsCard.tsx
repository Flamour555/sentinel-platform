type Props = {
  title: string;
  value: number;
};

export default function StatsCard({ title, value }: Props) {
  return (
    <div className="rounded-xl border border-zinc-800 p-6">
      <h3 className="text-zinc-400">{title}</h3>

      <p className="mt-3 text-4xl font-bold">{value}</p>
    </div>
  );
}
