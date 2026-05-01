import clsx from 'clsx';

interface ToggleProps {
  on: boolean;
  onChange: (on: boolean) => void;
}

export function Toggle({ on, onChange }: ToggleProps) {
  return (
    <div
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={clsx(
        'w-10 h-[22px] rounded-full relative cursor-pointer transition-colors duration-200 flex-shrink-0',
        on ? 'bg-brand' : 'bg-border-subtle',
      )}
    >
      <span
        className={clsx(
          'absolute top-[3px] w-4 h-4 bg-white rounded-full transition-all duration-200',
          on ? 'left-[21px]' : 'left-[3px]',
        )}
      />
    </div>
  );
}
