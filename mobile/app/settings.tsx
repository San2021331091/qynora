import { useState } from 'react';
import { Text, View } from 'react-native';
import { Card, BackHeader, IconBadge, Screen, SegmentedButtons, Switch } from '../src/components/ui';
import { farmer } from '../src/data/agri';
import { palette } from '../src/theme';

export default function Settings() {
  const [lang, setLang] = useState('bn');
  const [unit, setUnit] = useState('acre');
  const [toggles, setToggles] = useState({ weather: true, disease: true, price: true, task: false });
  const rows = [
    { k: 'weather', t: 'Weather alerts', s: 'Rain & storm warnings', i: 'weather-pouring', c: palette.sky, soft: '#e0f2fe' },
    { k: 'disease', t: 'Disease alerts', s: 'Outbreak risk near your farm', i: 'virus', c: '#dc2626', soft: '#fee2e2' },
    { k: 'price', t: 'Price alerts', s: 'Big market price changes', i: 'trending-up', c: palette.leaf, soft: '#dcfce7' },
    { k: 'task', t: 'Daily task reminder', s: 'Morning farm task list', i: 'clipboard-check-outline', c: palette.coral, soft: '#ffedd5' },
  ] as const;
  return (
    <Screen>
      <BackHeader title="Farm Settings" subtitle={farmer.farm} />
      <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
        <Card.Content className="gap-4 p-5">
          <Text className="font-extrabold text-ink">Language / ভাষা</Text>
          <SegmentedButtons value={lang} onValueChange={setLang} buttons={[{ value: 'bn', label: 'বাংলা' }, { value: 'en', label: 'English' }]} />
          <Text className="font-extrabold text-ink">Land unit</Text>
          <SegmentedButtons value={unit} onValueChange={setUnit} buttons={[{ value: 'acre', label: 'Acre' }, { value: 'bigha', label: 'Bigha' }, { value: 'decimal', label: 'Decimal' }]} />
        </Card.Content>
      </Card>
      <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
        <Card.Content className="p-2">
          {rows.map((r, idx) => (
            <View key={r.k}>
              <View className="flex-row items-center gap-3 p-3">
                <IconBadge icon={r.i} color={r.c} soft={r.soft} size={46} />
                <View className="flex-1">
                  <Text className="font-extrabold text-ink">{r.t}</Text>
                  <Text className="text-sm text-muted">{r.s}</Text>
                </View>
                <Switch value={toggles[r.k]} onValueChange={(v) => setToggles({ ...toggles, [r.k]: v })} color={palette.leaf} />
              </View>
              {idx < rows.length - 1 ? <View className="ml-16 h-px bg-line" /> : null}
            </View>
          ))}
        </Card.Content>
      </Card>
      <Text className="text-center text-xs text-muted">Qynora Agriculture · v1.0 · Sylhet, Bangladesh</Text>
    </Screen>
  );
}
