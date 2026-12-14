import { useRef, type ReactNode, type Ref } from 'react';
import { ScrollView, StyleSheet, type LayoutChangeEvent, type ScrollViewInstance } from 'react-native';

import { colors, spacing, Text } from '@/design';

export function useRevealSelected() {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const revealed = useRef(false);
  const reveal = (event: LayoutChangeEvent) => {
    if (revealed.current) return;
    revealed.current = true;
    const { x } = event.nativeEvent.layout;
    if (x > spacing.xl * 4) scrollRef.current?.scrollTo({ x: x - spacing.xl * 2, animated: false });
  };
  return { scrollRef, reveal };
}

type Props = { label?: string; children: ReactNode; scrollRef?: Ref<ScrollViewInstance> };

export function PickerRow({ label, children, scrollRef }: Props) {
  return (
    <ScrollView ref={scrollRef} horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.row}>
      {label ? (
        <Text variant="footnote" color={colors.muted} style={styles.label}>
          {label}
        </Text>
      ) : null}
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  row: { gap: spacing.sm, paddingHorizontal: spacing.xl, alignItems: 'center' },
  label: { width: 44, fontFamily: 'Inter_600SemiBold' },
});
