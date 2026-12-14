import { router } from 'expo-router';

import { Icon, icons, ListGroup, ListRow } from '@/design';

type Props = { simulator: boolean; night: boolean };

export function ModuleLinks({ simulator, night }: Props) {
  if (!simulator && !night) return null;
  return (
    <ListGroup>
      {simulator ? (
        <ListRow first chevron title="¿Me alcanza?" subtitle="Prueba una compra antes de hacerla" leading={<Icon name={icons.cart} size={22} />} onPress={() => router.push('/simulador')} />
      ) : null}
      {night ? (
        <ListRow first={!simulator} chevron title="Noche financiera" subtitle="Tu puntaje del día" leading={<Icon name={icons.moon} size={22} />} onPress={() => router.push('/noche-financiera')} />
      ) : null}
    </ListGroup>
  );
}
