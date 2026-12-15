import { StyleSheet, View } from 'react-native';

import { Bone, colors, radii, Skeleton, spacing } from '@/design';

// The default size of the spending donut.
const DONUT_SIZE = 200;
const DONUT_THICKNESS = 22;

function BalanceBones() {
  return (
    <View style={{ gap: 6 }}>
      <Bone width={96} height={10} lineHeight={20} />
      <Bone width={190} height={42} radius={radii.sm} lineHeight={52} />
      <Bone width={230} height={11} lineHeight={18} />
    </View>
  );
}

/** The ring of the spending donut, with room for the total in the middle. */
export function DonutBones() {
  return (
    <View style={styles.ring}>
      <Bone width={92} height={24} radius={8} lineHeight={34} />
      <Bone width={72} height={10} lineHeight={18} />
    </View>
  );
}

export function BalanceSkeleton() {
  return (
    <Skeleton>
      <BalanceBones />
    </Skeleton>
  );
}

/** Inicio before anything arrives, for the first load after opening the app. */
export function HomeSkeleton() {
  return (
    <Skeleton style={{ gap: spacing.xxxl }}>
      <View style={styles.header}>
        <View style={{ flex: 1, gap: 2 }}>
          <Bone width={130} height={10} lineHeight={17} />
          <Bone width={210} height={22} radius={8} lineHeight={30} />
        </View>
        <Bone width={44} height={44} radius={22} />
      </View>
      <BalanceBones />
      <View style={{ gap: spacing.lg }}>
        <Bone width={150} height={18} lineHeight={26} />
        <Bone height={40} radius={radii.pill} />
        <View style={{ alignSelf: 'center' }}>
          <DonutBones />
        </View>
      </View>
    </Skeleton>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  ring: {
    width: DONUT_SIZE,
    height: DONUT_SIZE,
    borderRadius: DONUT_SIZE / 2,
    borderWidth: DONUT_THICKNESS,
    borderColor: colors.skeleton,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
