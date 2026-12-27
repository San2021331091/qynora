import { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { Card, Chip, Heading, Hero, Icon, IconBadge, Screen, Searchbar, SectionHeader, Sparkline, useWide } from '../../src/components/ui';
import { prices } from '../../src/data/agri';
import { palette } from '../../src/theme';

export default function Market() {
  const [q, setQ] = useState(''); const { tablet } = useWide();
  const list = prices.filter((p) => (p.item + p.bangla).toLowerCase().includes(q.toLowerCase()));
  return (
    <Screen tabs>
      <Heading eyebrow="Sylhet wholesale market" title="Market Prices" subtitle="Today's bazaar rates · updated 7:30 AM" />
      <Searchbar placeholder="Search crop or fertilizer…" value={q} onChangeText={setQ}
        className="rounded-2xl bg-white" style={{ elevation: 1 }} inputStyle={{ fontSize: 15 }} />
      <View className="flex-row flex-wrap gap-2">
        <Chip selected icon="storefront" style={{ backgroundColor: '#dcfce7' }}>All</Chip>
        <Chip icon="sprout">Crops</Chip>
        <Chip icon="flask-outline">Fertilizer</Chip>
        <Chip icon="trending-up">Rising</Chip>
      </View>
      <Hero>
        <View className="flex-row items-center gap-4">
          <Image source={require('../../assets/crops/chilli.jpg')} resizeMode="cover" style={{ width: 64, height: 64, borderRadius: 18 }} />
          <View className="flex-1 gap-1">
            <Text className="text-sm font-bold uppercase tracking-widest text-sprout">Best price today</Text>
            <Text className="text-xl font-extrabold text-white">Green Chilli ৳85/kg</Text>
            <Text className="text-mint">Up 12.5% this week — good time to sell</Text>
          </View>
          <Icon name="trending-up" size={34} color="#4ade80" />
        </View>
      </Hero>
      <Card mode="elevated" className="rounded-[26px] bg-white" elevation={1}>
        <Card.Content className="gap-3 p-5">
          <View className="flex-row items-center justify-between">
            <View><Text className="text-lg font-extrabold text-ink">Rice Price Trend</Text>
            <Text className="text-sm text-muted">Last 7 days · ৳/kg</Text></View>
            <Chip compact icon="trending-up" style={{ backgroundColor: '#dcfce7' }} textStyle={{ color: '#16a34a', fontWeight: '800' }}>+8.7% this week</Chip>
          </View>
          <Sparkline data={[51,54,53,57,58,56,58]} height={72} />
          <View className="flex-row justify-between">{['Sat','Sun','Mon','Tue','Wed','Thu','Fri'].map(d=><Text key={d} className="text-xs font-bold text-muted">{d}</Text>)}</View>
        </Card.Content>
      </Card>
      <View className="flex-row flex-wrap gap-3">
      {list.map((p) => (
        <Card key={p.item} style={{ width: tablet ? '48.5%' : '100%' }} mode="elevated" className="rounded-3xl bg-white" elevation={1}>
          <Card.Content className="flex-row items-center gap-3 p-4">
            {p.image ? <Image source={p.image} resizeMode="cover" style={{ width: 54, height: 54, borderRadius: 16 }} /> : <IconBadge icon={p.icon} color={p.color} soft="#f2f7ee" size={50} />}
            <View className="flex-1">
              <Text className="text-base font-extrabold text-ink">{p.item}</Text>
              <Text className="text-sm text-muted">{p.bangla} · {p.unit}</Text>
            </View>
            <View className="items-end gap-1">
              <Text className="text-lg font-extrabold text-ink">৳{p.price.toLocaleString('en-IN')}</Text>
              <Chip compact icon={p.change > 0 ? 'arrow-up' : p.change < 0 ? 'arrow-down' : 'minus'}
                style={{ backgroundColor: p.change > 0 ? '#dcfce7' : p.change < 0 ? '#fee2e2' : '#f2f7ee' }}
                textStyle={{ color: p.change > 0 ? palette.leaf : p.change < 0 ? '#dc2626' : palette.muted, fontWeight: '800', fontSize: 11 }}>
                {p.change > 0 ? '+' : ''}{p.change}%
              </Chip>
            </View>
          </Card.Content>
        </Card>
      ))}
      </View>
      <Text className="text-center text-xs text-muted">Source: Department of Agricultural Marketing, Sylhet</Text>
    </Screen>
  );
}
