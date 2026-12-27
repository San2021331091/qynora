import { useCallback, useEffect, useRef, useState } from 'react';
import { Image, Platform, Pressable, Text, View } from 'react-native';
import { ActivityIndicator, ProgressBar } from 'react-native-paper';
import { BackHeader, Button, Card, Chip, Hero, Icon, IconBadge, Screen, useWide } from '../src/components/ui';
import { diseases } from '../src/data/agri';
import { palette } from '../src/theme';

const ML_URL = (process.env.EXPO_PUBLIC_ML_URL ?? 'http://localhost:8000').replace(/\/$/, '');

const SAMPLES = [
  { id: 'late-blight', label: 'Potato leaf', fileName: 'late-blight.jpg', image: require('../assets/crops/late-blight.jpg') },
  { id: 'rice-blast', label: 'Rice leaf', fileName: 'rice-blast.jpg', image: require('../assets/crops/rice-blast.jpg') },
  { id: 'tomato', label: 'Tomato', fileName: 'tomato.jpg', image: require('../assets/crops/tomato.jpg') },
] as const;

type Picked = { uri: string; preview: any; name: string; sampleId?: string; file?: File };

/** Bundled-asset URI on native (resolveAssetSource) and web (asset object/string). */
function sampleUri(image: any): string {
  const ras = (Image as any).resolveAssetSource;
  if (typeof ras === 'function') return ras(image)?.uri ?? '';
  return typeof image === 'string' ? image : (image?.uri ?? image?.default ?? '');
}
type TopItem = { label: string; confidence: number };
type Result = {
  label: string;
  confidence: number;
  top: TopItem[];
  treatment?: string;
  prevention?: string;
  healthy: boolean;
};

/** Accept the common /predict response shapes and normalize confidence to 0..1. */
function normalize(raw: any): Result {
  const pct = (v: any) => {
    const n = Number(v ?? 0);
    if (!Number.isFinite(n)) return 0;
    return Math.min(1, Math.max(0, n > 1 ? n / 100 : n));
  };
  const labelOf = (o: any) =>
    String(o?.label ?? o?.disease ?? o?.prediction ?? o?.class ?? o?.name ?? o ?? 'Unknown');
  const confOf = (o: any) => pct(o?.confidence ?? o?.probability ?? o?.score ?? o?.prob);
  const list: any[] = raw?.top3 ?? raw?.top_3 ?? raw?.top ?? raw?.predictions ?? raw?.results ?? [];
  const top: TopItem[] = (Array.isArray(list) ? list : [])
    .map((o) => ({ label: labelOf(o), confidence: confOf(o) }))
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3);
  const label = labelOf(raw?.prediction && typeof raw.prediction === 'object' ? raw.prediction : raw);
  const confidence = confOf(raw?.prediction && typeof raw.prediction === 'object' ? raw.prediction : raw) || top[0]?.confidence || 0;
  const healthy = Boolean(raw?.healthy ?? raw?.is_healthy) || /healthy/i.test(label);
  return {
    label,
    confidence,
    top: top.length ? top : [{ label, confidence }],
    treatment: raw?.treatment ?? raw?.advice?.treatment,
    prevention: raw?.prevention ?? raw?.advice?.prevention,
    healthy,
  };
}

/** Local treatment/prevention guide when the ML service returns only a label. */
function guideFor(label: string) {
  const key = label.toLowerCase().replace(/[_-]+/g, ' ');
  const match = diseases.find(
    (d) => key.includes(d.name.toLowerCase()) || key.includes(d.id.replace(/-/g, ' ')),
  );
  if (match) return { treatment: match.treatment, prevention: match.prevention };
  if (/healthy/.test(key))
    return {
      treatment: 'No treatment needed. Keep the current fertilizer and irrigation routine.',
      prevention: 'Scout leaves weekly, keep spacing airy, and remove fallen infected leaves.',
    };
  return {
    treatment: 'Isolate affected plants and confirm with your local agriculture officer (DAE) before spraying.',
    prevention: 'Use certified seed, balanced fertilizer, crop rotation and good field drainage.',
  };
}

export default function Detect() {
  const { tablet } = useWide();
  const [picked, setPicked] = useState<Picked>({
    uri: sampleUri(SAMPLES[0].image),
    preview: SAMPLES[0].image,
    name: SAMPLES[0].fileName,
    sampleId: SAMPLES[0].id,
  });
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const [serverUp, setServerUp] = useState<boolean | null>(null);
  const inputRef = useRef<any>(null);

  const checkHealth = useCallback(async () => {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 4000);
      const res = await fetch(`${ML_URL}/health`, { signal: ctrl.signal });
      clearTimeout(t);
      setServerUp(res.ok);
      return res.ok;
    } catch {
      setServerUp(false);
      return false;
    }
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  function chooseSample(s: (typeof SAMPLES)[number]) {
    setPicked({ uri: sampleUri(s.image), preview: s.image, name: s.fileName, sampleId: s.id });
    setResult(null);
    setError('');
  }

  function upload() {
    if (Platform.OS === 'web') {
      inputRef.current?.click();
    } else {
      setError('Photo upload works in the web build for now — try a sample leaf below, or open Qynora on the web to upload your own photo.');
    }
  }

  function onFile(e: any) {
    const file: File | undefined = e?.target?.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPicked({ uri: url, preview: { uri: url }, name: file.name, file });
    setResult(null);
    setError('');
    e.target.value = '';
  }

  async function analyze() {
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const form = new FormData();
      if (picked.file) {
        form.append('file', picked.file, picked.name);
      } else if (Platform.OS === 'web') {
        const blob = await (await fetch(picked.uri)).blob();
        form.append('file', blob, picked.name);
      } else {
        form.append('file', { uri: picked.uri, name: picked.name, type: 'image/jpeg' } as any);
      }
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 30000);
      const res = await fetch(`${ML_URL}/predict`, { method: 'POST', body: form, signal: ctrl.signal });
      clearTimeout(t);
      if (!res.ok) throw new Error(`ML service replied ${res.status}`);
      const data = await res.json();
      setResult(normalize(data));
      setServerUp(true);
    } catch {
      setServerUp(false);
      setError(
        `Couldn't reach the Crop Doctor AI service at ${ML_URL}. The plant-disease ML server may be offline — start it, then tap Retry.`,
      );
    } finally {
      setBusy(false);
    }
  }

  const guide = result ? guideFor(result.label) : null;
  const accent = result?.healthy ? palette.leaf : '#dc2626';

  const left = (
    <View className="gap-4" style={{ width: tablet ? '52%' : '100%' }}>
      <Card mode="elevated" className="overflow-hidden rounded-3xl bg-white" elevation={1}>
        <View>
          <Image source={picked.preview} resizeMode="cover" style={{ width: '100%', height: tablet ? 320 : 188 }} />
          <View className="absolute left-3 top-3 flex-row items-center gap-1 rounded-full px-3 py-1" style={{ backgroundColor: 'rgba(10,46,31,0.82)' }}>
            <Icon name={picked.sampleId ? 'image-outline' : 'camera-outline'} size={14} color="#ffffff" />
            <Text className="text-xs font-bold text-white">
              {picked.sampleId ? `Sample · ${SAMPLES.find((s) => s.id === picked.sampleId)?.label}` : picked.name}
            </Text>
          </View>
        </View>
        <Card.Content className="gap-3 p-4">
          <Button mode="outlined" icon="upload" contentStyle={{ height: 48 }} className="rounded-2xl" onPress={upload}>
            Upload leaf photo
          </Button>
          <Text className="text-center text-xs text-muted">Clear, close-up leaf photo in daylight works best.</Text>
        </Card.Content>
      </Card>

      <View className="gap-2">
        <Text className="font-extrabold text-ink">Or try a sample leaf</Text>
        <View className="flex-row gap-3">
          {SAMPLES.map((s) => {
            const active = picked.sampleId === s.id;
            return (
              <Pressable key={s.id} onPress={() => chooseSample(s)} style={{ flex: 1 }} accessibilityLabel={`Sample ${s.label}`}>
                <View
                  className="overflow-hidden rounded-2xl bg-white"
                  style={{ borderWidth: 3, borderColor: active ? palette.leaf : 'transparent', elevation: 1 }}
                >
                  <Image source={s.image} resizeMode="cover" style={{ width: '100%', height: 60 }} />
                  <View className="flex-row items-center justify-center gap-1 py-2">
                    {active ? <Icon name="check-circle" size={15} color={palette.leaf} /> : null}
                    <Text className={`text-xs font-extrabold ${active ? 'text-leaf' : 'text-ink'}`}>{s.label}</Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );

  const right = (
    <View className="gap-4" style={{ width: tablet ? '45%' : '100%' }}>
      <Button
        mode="contained"
        icon={busy ? undefined : 'stethoscope'}
        loading={busy}
        disabled={busy}
        contentStyle={{ height: 56 }}
        className="rounded-2xl"
        onPress={analyze}
      >
        {busy ? 'Analyzing leaf…' : 'Analyze leaf with AI'}
      </Button>

      {busy ? (
        <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
          <Card.Content className="flex-row items-center gap-3 p-5">
            <ActivityIndicator color={palette.leaf} />
            <View className="flex-1">
              <Text className="font-extrabold text-ink">Crop Doctor is examining your leaf</Text>
              <Text className="text-sm text-muted">Matching spots, colour and patterns against known diseases…</Text>
            </View>
          </Card.Content>
        </Card>
      ) : null}

      {error && !busy ? (
        <Card mode="elevated" className="rounded-3xl" style={{ backgroundColor: '#fff7ed' }} elevation={1}>
          <Card.Content className="gap-3 p-5">
            <View className="flex-row items-center gap-3">
              <IconBadge icon="cloud-off-outline" color="#dc2626" soft="#fee2e2" size={48} />
              <Text className="flex-1 text-base font-extrabold text-ink">AI service offline</Text>
            </View>
            <Text className="text-sm leading-5 text-muted">{error}</Text>
            <Button mode="contained" icon="refresh" contentStyle={{ height: 48 }} className="rounded-2xl" onPress={analyze}>
              Retry analysis
            </Button>
          </Card.Content>
        </Card>
      ) : null}

      {result && guide && !busy ? (
        <Card
          mode="elevated"
          className="rounded-3xl"
          style={{ backgroundColor: result.healthy ? '#f0fdf4' : '#ffffff', borderWidth: 1, borderColor: result.healthy ? '#bbf7d0' : '#fecaca' }}
          elevation={1}
        >
          <Card.Content className="gap-4 p-5">
            <View className="flex-row items-center gap-3">
              <IconBadge
                icon={result.healthy ? 'check-decagram' : 'virus-outline'}
                color={accent}
                soft={result.healthy ? '#dcfce7' : '#fee2e2'}
                size={54}
              />
              <View className="flex-1">
                <Text className="text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
                  {result.healthy ? 'Healthy leaf' : 'Disease detected'}
                </Text>
                <Text className="text-xl font-extrabold leading-6 text-ink">{result.label}</Text>
              </View>
              <Text className="text-2xl font-extrabold" style={{ color: accent }}>
                {Math.round(result.confidence * 100)}%
              </Text>
            </View>

            <View className="gap-1">
              <Text className="text-xs font-bold text-muted">AI confidence</Text>
              <ProgressBar progress={result.confidence} color={accent} style={{ height: 10, borderRadius: 99, backgroundColor: '#e2efe4' }} />
            </View>

            <View className="gap-2">
              <Text className="font-extrabold text-ink">Top matches</Text>
              {result.top.map((t, i) => (
                <View key={`${t.label}-${i}`} className="gap-1">
                  <View className="flex-row items-center justify-between gap-2">
                    <Text className="flex-1 text-sm font-bold text-ink" numberOfLines={1}>
                      {i + 1}. {t.label}
                    </Text>
                    <Text className="text-sm font-extrabold text-muted">{Math.round(t.confidence * 100)}%</Text>
                  </View>
                  <ProgressBar
                    progress={t.confidence}
                    color={i === 0 ? accent : palette.saffron}
                    style={{ height: 7, borderRadius: 99, backgroundColor: '#eef6ee' }}
                  />
                </View>
              ))}
            </View>

            <View className="gap-1 rounded-2xl bg-chalk p-4">
              <View className="flex-row items-center gap-2">
                <Icon name="medical-bag" size={18} color={palette.leaf} />
                <Text className="font-extrabold text-ink">Treatment</Text>
              </View>
              <Text className="text-sm leading-5 text-muted">{result.treatment ?? guide.treatment}</Text>
            </View>
            <View className="gap-1 rounded-2xl bg-chalk p-4">
              <View className="flex-row items-center gap-2">
                <Icon name="shield-check-outline" size={18} color={palette.sky} />
                <Text className="font-extrabold text-ink">Prevention</Text>
              </View>
              <Text className="text-sm leading-5 text-muted">{result.prevention ?? guide.prevention}</Text>
            </View>
            <Text className="text-xs text-muted">AI can make mistakes — confirm severe cases with your local agriculture officer.</Text>
          </Card.Content>
        </Card>
      ) : null}

      {!result && !error && !busy ? (
        <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
          <Card.Content className="gap-3 p-5">
            <Text className="font-extrabold text-ink">How Crop Doctor works</Text>
            {[
              ['camera-outline', 'Upload or pick a sample leaf photo'],
              ['brain', 'AI checks the leaf for disease patterns'],
              ['medical-bag', 'Get the diagnosis with treatment & prevention'],
            ].map(([icon, text]) => (
              <View key={text} className="flex-row items-center gap-3">
                <IconBadge icon={icon} color={palette.leaf} soft="#dcfce7" size={38} />
                <Text className="flex-1 text-sm font-semibold text-ink">{text}</Text>
              </View>
            ))}
          </Card.Content>
        </Card>
      ) : null}
    </View>
  );

  return (
    <Screen>
      {Platform.OS === 'web'
        ? // Hidden native file picker (web) — triggered by "Upload leaf photo".
          // @ts-ignore DOM input is only rendered on web.
          <input ref={inputRef} type="file" accept="image/*" onChange={onFile} style={{ display: 'none' }} />
        : null}
      <BackHeader title="Crop Doctor" subtitle="Plant Disease Detection (AI)" />

      <Hero>
        <View className="flex-row items-center gap-4">
          <IconBadge icon="doctor" color="#ffffff" soft="rgba(255,255,255,0.18)" size={56} />
          <View className="flex-1 gap-1">
            <Text className="text-xl font-extrabold text-white">AI leaf diagnosis</Text>
            <Text className="text-sm leading-5 text-mint">Leaf photo pathan, rog shonakto korun — diagnosis & treatment in seconds.</Text>
          </View>
        </View>
        <View className="mt-3 flex-row gap-2">
          <Chip compact icon="camera-outline" style={{ backgroundColor: 'rgba(255,255,255,0.16)' }} textStyle={{ color: '#ffffff', fontWeight: '700' }}>
            Photo diagnosis
          </Chip>
          <Chip
            compact
            icon={serverUp === null ? 'timer-sand' : serverUp ? 'check-circle' : 'cloud-off-outline'}
            style={{ backgroundColor: serverUp ? 'rgba(74,222,128,0.25)' : 'rgba(245,158,11,0.28)' }}
            textStyle={{ color: '#ffffff', fontWeight: '700' }}
          >
            {serverUp === null ? 'Checking AI service…' : serverUp ? 'AI service online' : 'AI service offline'}
          </Chip>
        </View>
      </Hero>

      <View className={tablet ? 'flex-row items-start justify-between gap-5' : 'gap-4'}>
        {left}
        {right}
      </View>
    </Screen>
  );
}
