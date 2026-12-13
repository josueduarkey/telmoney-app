import { Host, Switch } from '@expo/ui';

type Props = { value: boolean; onValueChange: (value: boolean) => void; label?: string; disabled?: boolean };

export function Toggle({ value, onValueChange, label, disabled }: Props) {
  return (
    <Host matchContents>
      <Switch value={value} onValueChange={onValueChange} label={label} disabled={disabled} />
    </Host>
  );
}
