import { ActivityIndicator, View } from 'react-native';

import { colors, spacing } from '../tokens';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import { icons } from './icons';
import { Text } from './Text';

type Props = {
  title: string;
  message?: string;
  icon?: IconName;
  action?: { label: string; onPress: () => void };
};

export function EmptyState({ title, message, icon, action }: Props) {
  return (
    <View style={{ alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xxxl, paddingHorizontal: spacing.xl }}>
      {icon && <Icon name={icon} size={28} color={colors.faint} />}
      <Text variant="bodyStrong" align="center">
        {title}
      </Text>
      {message ? (
        <Text variant="callout" color={colors.muted} align="center">
          {message}
        </Text>
      ) : null}
      {action && <Button label={action.label} variant="secondary" size="md" onPress={action.onPress} style={{ marginTop: spacing.sm }} />}
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <EmptyState
      icon={icons.warning}
      title="No se pudo cargar"
      message={message}
      action={onRetry ? { label: 'Reintentar', onPress: onRetry } : undefined}
    />
  );
}

export function LoadingState() {
  return (
    <View style={{ paddingVertical: spacing.xxxl, alignItems: 'center' }}>
      <ActivityIndicator color={colors.muted} />
    </View>
  );
}
