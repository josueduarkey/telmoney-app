import { StyleSheet, View } from 'react-native';

import { Bone, Skeleton, SkeletonRows, spacing } from '@/design';

const days = [3, 2];

/** The movements list while the first page loads: two days with their rows. */
export function FeedSkeleton() {
  return (
    <Skeleton>
      {days.map((rows, index) => (
        <View key={index}>
          <View style={styles.header}>
            <Bone width={110} height={10} lineHeight={17} />
            <Bone width={48} height={10} lineHeight={17} />
          </View>
          <SkeletonRows count={rows} />
        </View>
      ))}
    </Skeleton>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: spacing.lg, paddingBottom: spacing.sm },
});
