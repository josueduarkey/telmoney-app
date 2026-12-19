import { CameraView, useCameraPermissions } from 'expo-camera';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, Linking, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, colors, fonts, icons, radii, spacing, Text } from '@/design';
import { CaptureHeader, CaptureMessage, ProposalRows, useProposal, useReceiptScan } from '@/features/capture';
import { saveLabels } from '@/features/entry';
import { formatMoney } from '@/lib/money';

const FRAME_HEIGHT = 380;

function ScanLine() {
  const [offset] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const sweep = Animated.loop(
      Animated.sequence([
        Animated.timing(offset, { toValue: FRAME_HEIGHT - 4, duration: 1800, useNativeDriver: true }),
        Animated.timing(offset, { toValue: 0, duration: 1800, useNativeDriver: true }),
      ]),
    );
    sweep.start();
    return () => sweep.stop();
  }, [offset]);
  return <Animated.View style={[styles.scan, { transform: [{ translateY: offset }] }]} />;
}

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const scan = useReceiptScan(cameraRef);
  const { phase } = scan;
  const read = phase.name === 'read' ? phase.result : null;
  const proposal = useProposal(read?.propuesta ?? null);
  const byHand = () => proposal.fixByHand();

  if (!permission) return <View style={styles.dark} />;

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.light}>
        <CaptureHeader title="Cámara" />
        <View style={styles.body}>
          <CaptureMessage
            icon={icons.camera}
            title="Necesitamos la cámara"
            text="Para leer el total de tus recibos. La foto solo se usa para eso."
            primary={
              permission.canAskAgain
                ? { label: 'Permitir cámara', onPress: requestPermission }
                : { label: 'Abrir Ajustes', onPress: () => Linking.openSettings() }
            }
            secondary={{ label: 'Escribirlo a mano', onPress: byHand }}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (phase.name === 'missed' || phase.name === 'unavailable') {
    return (
      <SafeAreaView style={styles.light}>
        <CaptureHeader title="Cámara" />
        <View style={styles.body}>
          {phase.name === 'missed' ? (
            <CaptureMessage
              icon={icons.camera}
              title="No pudimos leer el recibo"
              text={phase.message}
              primary={{ label: 'Repetir', onPress: scan.retake }}
              secondary={{ label: 'Escribirlo a mano', onPress: byHand }}
            />
          ) : (
            <CaptureMessage
              icon={icons.camera}
              title="Todavía no leo recibos aquí"
              text="Muy pronto vas a poder anotar con una foto desde la app. Por ahora, escríbelo a mano."
              primary={{ label: 'Escribirlo a mano', onPress: byHand }}
              secondary={{ label: 'Cerrar', onPress: () => router.back() }}
            />
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.dark}>
      {phase.name === 'aiming' ? (
        <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back" onCameraReady={scan.onReady} />
      ) : (
        <Image source={{ uri: phase.photo }} style={StyleSheet.absoluteFill} contentFit="cover" />
      )}
      <SafeAreaView style={styles.overlay}>
        <CaptureHeader title="Cámara" color={colors.surface} />
        <View style={styles.middle}>
          <Text variant="callout" color={colors.surface} align="center">
            {phase.name === 'reading' ? 'Leyendo tu recibo…' : 'Acomoda el recibo dentro del marco'}
          </Text>
          <View style={styles.frame}>{phase.name === 'aiming' ? <ScanLine /> : null}</View>
        </View>
        {phase.name === 'aiming' ? (
          <View style={styles.bottom}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Tomar foto del recibo"
              accessibilityState={{ disabled: !scan.ready }}
              disabled={!scan.ready}
              onPress={scan.shoot}
              style={({ pressed }) => [styles.shutter, (!scan.ready || pressed) && { opacity: 0.6 }]}
            >
              <View style={styles.shutterInner} />
            </Pressable>
            <View style={styles.modes} accessibilityRole="tablist">
              <View style={[styles.mode, styles.modeOn]} accessibilityRole="tab" accessibilityState={{ selected: true }}>
                <Text variant="footnote" style={{ fontFamily: fonts.semibold }}>
                  Recibo
                </Text>
              </View>
              <Pressable accessibilityRole="tab" accessibilityState={{ selected: false }} onPress={() => router.replace('/audio')} style={styles.mode}>
                <Text variant="footnote" color={colors.surface} style={{ fontFamily: fonts.semibold }}>
                  Audio
                </Text>
              </Pressable>
            </View>
          </View>
        ) : null}
        {phase.name === 'reading' ? <ActivityIndicator color={colors.surface} size="large" style={styles.bottom} /> : null}
      </SafeAreaView>

      {read ? (
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={{ gap: spacing.xs }}>
            <Text variant="footnote" color={colors.muted}>
              Total detectado
            </Text>
            <Text style={styles.total}>{formatMoney(read.total)}</Text>
          </View>
          <ProposalRows
            onEdit={byHand}
            rows={[
              { label: 'Comercio', value: read.comercio ?? null, missing: 'No lo encontramos' },
              { label: 'Categoría sugerida', value: proposal.categoryName, missing: 'Sin categoría' },
              { label: 'Cuenta', value: proposal.accountName, missing: 'Sin cuenta' },
            ]}
          />
          <View style={styles.sheetActions}>
            <View style={{ flex: 1 }}>
              <Button label="Repetir" variant="tonal" onPress={scan.retake} />
            </View>
            <View style={{ flex: 1.4 }}>
              {proposal.canSave ? (
                <Button label={saveLabels[read.propuesta.tipo]} loading={proposal.saving} onPress={proposal.save} />
              ) : (
                <Button label="Escribirlo a mano" onPress={byHand} />
              )}
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  dark: { flex: 1, backgroundColor: '#000' },
  light: { flex: 1, backgroundColor: colors.surface },
  body: { flex: 1, padding: spacing.xl },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  middle: { flex: 1, justifyContent: 'center', paddingHorizontal: spacing.xl, gap: spacing.lg },
  frame: { height: FRAME_HEIGHT, borderRadius: radii.lg, borderWidth: 2, borderColor: 'rgba(255,255,255,0.9)', overflow: 'hidden' },
  scan: { height: 3, marginHorizontal: spacing.md, borderRadius: 2, backgroundColor: colors.brand },
  bottom: { alignItems: 'center', gap: spacing.lg, paddingBottom: spacing.xl },
  shutter: { width: 76, height: 76, borderRadius: 38, borderWidth: 4, borderColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.surface },
  modes: { flexDirection: 'row', gap: 4, padding: 4, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.18)' },
  mode: { minHeight: 36, minWidth: 80, paddingHorizontal: spacing.lg, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  modeOn: { backgroundColor: colors.surface },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    gap: spacing.lg,
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.surface,
  },
  handle: { alignSelf: 'center', width: 36, height: 5, borderRadius: 3, backgroundColor: colors.lineStrong },
  total: { fontFamily: fonts.displayExtraBold, fontSize: 40, lineHeight: 46, letterSpacing: -1.2, color: colors.ink },
  sheetActions: { flexDirection: 'row', gap: spacing.sm },
});
