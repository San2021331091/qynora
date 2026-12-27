import { Text, View } from 'react-native';
import { BackHeader, Card, Chip, Icon, IconBadge, Screen } from '../../src/components/ui';
import { calendar } from '../../src/data/agri';
import { palette } from '../../src/theme';

export default function Calendar() {
  return (
    <Screen tabs>
      <BackHeader title="Crop Calendar" subtitle="Rabi season plan · Sylhet region" />
      {calendar.map((m, i) => (
        <View key={m.month} className="flex-row gap-3">
          <View className="items-center">
            <View className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: i === 0 ? palette.leaf : '#dcfce7' }}>
              <Icon name={i === 0 ? 'calendar-check' : 'calendar-outline'} size={20} color={i === 0 ? '#fff' : palette.leaf} />
            </View>
            {i < calendar.length - 1 ? <View className="w-0.5 flex-1 bg-line" /> : null}
          </View>
          <Card mode="elevated" className="mb-1 flex-1 rounded-3xl bg-white" elevation={1}>
            <Card.Content className="gap-3 p-5">
              <View className="flex-row items-center justify-between">
                <Text className="text-lg font-extrabold text-ink">{m.month}</Text>
                <Chip compact style={{ backgroundColor: i === 0 ? '#dcfce7' : '#f2f7ee' }} textStyle={{ color: palette.leaf, fontWeight: '800' }}>{i === 0 ? 'This month' : m.season}</Chip>
              </View>
              {m.items.map((it) => (
                <View key={it} className="flex-row items-center gap-2">
                  <Icon name="sprout" size={16} color={palette.leaf} />
                  <Text className="flex-1 text-sm font-medium text-ink">{it}</Text>
                </View>
              ))}
            </Card.Content>
          </Card>
        </View>
      ))}
    </Screen>
  );
}
