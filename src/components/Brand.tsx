import { Icon, useOnline } from './ui';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <img src="/icons/icon.svg" alt="" className="h-8 w-8" />
      <div className="leading-tight">
        <div className={`text-base font-bold ${light ? 'text-white' : 'text-navy-800'}`}>JAMB Prep</div>
        <div className={`text-[11px] ${light ? 'text-navy-100' : 'text-slate-500'}`}>Practise. Improve. Excel.</div>
      </div>
    </div>
  );
}

export function OnlineBadge() {
  const online = useOnline();
  return (
    <span title={online ? 'Online' : 'Offline – everything still works'} className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium ${online ? 'bg-accent-50 text-accent-700' : 'bg-slate-200 text-slate-700'}`}>
      <Icon name={online ? 'wifi' : 'wifiOff'} className="h-3.5 w-3.5" />
      {online ? 'Online' : 'Offline'}
    </span>
  );
}

