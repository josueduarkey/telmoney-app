import { View } from 'react-native';

import { colors, spacing } from '../tokens';
import { EmptyState, ErrorState, LoadingState } from './StateView';
import { icons } from './icons';

type Props = { error?: string | null; onRetry?: () => void; missing?: string; onClose: () => void };

/** What a sheet shows while it has nothing to edit: loading, an error, or an item that is no longer there. */
export function SheetMessage({ error, onRetry, missing, onClose }: Props) {
  return (
    <View style={{ padding: spacing.xl, backgroundColor: colors.surface }}>
      {error ? (
        <ErrorState message={error} onRetry={onRetry} />
      ) : missing ? (
        <EmptyState icon={icons.warning} title={missing} action={{ label: 'Cerrar', onPress: onClose }} />
      ) : (
        <LoadingState />
      )}
    </View>
  );
}
