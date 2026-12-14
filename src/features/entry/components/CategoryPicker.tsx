import { ScrollView } from 'react-native';

import type { Category } from '@/core/api/types';
import { categoryLabel, categoryStyle, Chip, spacing } from '@/design';

type Props = { categories: Category[]; value: number | null; onChange: (id: number) => void };

export function CategoryPicker({ categories, value, onChange }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: spacing.xl }}>
      {categories.map((category) => {
        const style = categoryStyle(category.nombre);
        return (
          <Chip
            key={category.id}
            label={categoryLabel(category.nombre)}
            selected={category.id === value}
            icon={{ ios: style.symbol, android: style.material }}
            iconColor={style.text}
            onPress={() => onChange(category.id)}
          />
        );
      })}
    </ScrollView>
  );
}
