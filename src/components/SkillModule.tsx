interface SkillModuleProps {
  name: string;
  version: string;
  load: number;
}

export function SkillModule({ name, version, load }: SkillModuleProps) {
  return (
    <div className="bg-black/60 border border-green-500/30 p-4 font-mono">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-green-500 text-xs">[MODULE]</span>
          <span className="text-cyan-400 text-sm font-bold">{name}</span>
        </div>
        <span className="text-gray-400 text-xs">v{version}</span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400">LOAD:</span>
        <div className="flex-1 h-2 bg-black border border-green-500/30">
          <div
            className="h-full bg-gradient-to-r from-green-500 to-cyan-400 transition-all duration-1000"
            style={{ width: `${load}%` }}
          />
        </div>
        <span className="text-xs text-green-500">{load}%</span>
      </div>

      <div className="mt-2 text-xs text-green-500">
        STATUS: <span className="text-cyan-400">LOADED</span>
      </div>
    </div>
  );
}
