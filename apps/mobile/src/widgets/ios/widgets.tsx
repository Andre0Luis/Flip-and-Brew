import { Capsule, Circle, Gauge, HStack, Image, Rectangle, Spacer, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import { clipShape, containerBackground, font, foregroundStyle, frame, gaugeStyle, lineLimit, minimumScaleFactor, padding, tint, widgetURL } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';
import type { WidgetData } from '@/lib/widgetData';

// Atenção: o código dentro de cada função com 'widget' roda isolado, dentro da extensão do widget.
// Por isso as cores, o fundo e o cabeçalho ficam declarados dentro de cada função, e nada vem de fora além das props.

/** Só a frase do dia. */
const QuoteWidget = (props: WidgetData, env: WidgetEnvironment) => {
  'widget';
  const FG = '#F6EEE1';
  const MUTED = '#B9A491';
  const ACCENT = '#E0B25E';
  const family = env.widgetFamily;
  if (family === 'accessoryInline') return <Text modifiers={[lineLimit(1)]}>{props.quote.text}</Text>;
  if (family === 'accessoryRectangular') return <Text modifiers={[font({ size: 12, design: 'serif' }), lineLimit(3)]}>{props.quote.text}</Text>;
  const small = family === 'systemSmall';
  const large = family === 'systemLarge' || family === 'systemExtraLarge';
  const BG = { type: 'linearGradient' as const, colors: ['#3A2417', '#140D09'], startPoint: { x: 0, y: 0 }, endPoint: { x: 1, y: 1 } };
  return (
    <VStack alignment="leading" spacing={6} modifiers={[padding({ all: 16 }), containerBackground(BG, 'widget'), widgetURL('flipandbrew://')]}>
      <HStack spacing={5}>
        <Image systemName="cup.and.saucer.fill" size={11} color={ACCENT} />
        <Text modifiers={[font({ size: 11, weight: 'bold', design: 'serif' }), foregroundStyle(ACCENT), lineLimit(1)]}>Flip & Brew</Text>
        <Spacer />
        {!small && <Text modifiers={[font({ size: 10 }), foregroundStyle(MUTED), lineLimit(1)]}>{props.labels.quote}</Text>}
      </HStack>
      <Spacer />
      {large && <Image systemName="quote.opening" size={26} color={ACCENT} />}
      <Text modifiers={[font({ size: large ? 24 : small ? 14 : 17, design: 'serif' }), foregroundStyle(FG), lineLimit(large ? 9 : small ? 6 : 4), minimumScaleFactor(0.7)]}>{props.quote.text}</Text>
      <Spacer />
      <HStack spacing={6}>
        <Capsule modifiers={[foregroundStyle(ACCENT), frame({ width: 16, height: 3 })]} />
        <Text modifiers={[font({ size: 10 }), foregroundStyle(MUTED), lineLimit(1)]}>{props.quote.author}</Text>
        <Spacer />
      </HStack>
    </VStack>
  );
};

/** O copo: enchendo quando há um em andamento; parado, mostra o tempo offline de hoje. */
const BrewWidget = (props: WidgetData, env: WidgetEnvironment) => {
  'widget';
  const FG = '#F6EEE1';
  const MUTED = '#B9A491';
  const ACCENT = '#E0B25E';
  const b = props.brew;
  const family = env.widgetFamily;
  const level = b.active ? b.percent : props.today.percent;
  const big = b.active ? `${b.percent}%` : props.offline.todayText;
  if (family === 'accessoryInline') return <Text modifiers={[lineLimit(1)]}>{b.active ? `${props.labels.brew} ${b.percent}%` : `${props.labels.offlineToday}: ${props.offline.todayText}`}</Text>;
  if (family === 'accessoryCircular') {
    return (
      <Gauge value={level / 100} currentValueLabel={<Text>{`${level}`}</Text>} modifiers={[gaugeStyle('circularCapacity')]}>
        <Text>%</Text>
      </Gauge>
    );
  }
  if (family === 'accessoryRectangular') {
    return (
      <VStack alignment="leading" spacing={1}>
        <Text modifiers={[font({ size: 11 }), lineLimit(1)]}>{b.active ? props.labels.brew : props.labels.offlineToday}</Text>
        <Text modifiers={[font({ size: 20, weight: 'bold' })]}>{big}</Text>
        <Gauge value={level / 100} modifiers={[gaugeStyle('linearCapacity')]} />
      </VStack>
    );
  }
  const small = family === 'systemSmall';
  const BG = { type: 'linearGradient' as const, colors: ['#3A2417', '#140D09'], startPoint: { x: 0, y: 0 }, endPoint: { x: 1, y: 1 } };
  const height = small ? 52 : 74;
  const width = small ? 40 : 58;
  const filled = Math.max(0, Math.min(1, level / 100)) * height;
  // o copo é um vidro: o café sobe de baixo para cima, com a espuma na linha do nível
  const cup = (
    <ZStack alignment="bottom" modifiers={[frame({ width, height }), clipShape('roundedRectangle', 12)]}>
      <Rectangle modifiers={[foregroundStyle('#4A352A'), frame({ width, height })]} />
      <VStack spacing={0}>
        <Rectangle modifiers={[foregroundStyle('#D9A66B'), frame({ width, height: filled > 0 ? 4 : 0 })]} />
        <Rectangle modifiers={[foregroundStyle({ type: 'linearGradient', colors: ['#A9672F', '#5A3016'], startPoint: { x: 0.5, y: 0 }, endPoint: { x: 0.5, y: 1 } }), frame({ width, height: Math.max(0, filled - 4) })]} />
      </VStack>
    </ZStack>
  );
  const text = (
    <VStack alignment="leading" spacing={2}>
      <Text modifiers={[font({ size: small ? 20 : 30, weight: 'bold', design: 'serif' }), foregroundStyle(FG), lineLimit(1), minimumScaleFactor(0.7)]}>{big}</Text>
      <Text modifiers={[font({ size: 11 }), foregroundStyle(MUTED), lineLimit(1)]}>{b.active ? `${b.name} · ${b.remainingMin} ${props.labels.remaining}` : props.labels.offlineToday}</Text>
      {!small && <Text modifiers={[font({ size: 11 }), foregroundStyle(ACCENT), lineLimit(2)]}>{b.active ? props.labels.brew : props.labels.idleHint}</Text>}
    </VStack>
  );
  return (
    <VStack alignment="leading" spacing={6} modifiers={[padding({ all: 16 }), containerBackground(BG, 'widget'), widgetURL('flipandbrew://')]}>
      <HStack spacing={5}>
        <Image systemName="cup.and.saucer.fill" size={11} color={ACCENT} />
        <Text modifiers={[font({ size: 11, weight: 'bold', design: 'serif' }), foregroundStyle(ACCENT), lineLimit(1)]}>Flip & Brew</Text>
        <Spacer />
      </HStack>
      <Spacer />
      {small ? (
        <VStack alignment="leading" spacing={4}>
          {cup}
          {text}
        </VStack>
      ) : (
        <HStack spacing={16}>
          {cup}
          {text}
          <Spacer />
        </HStack>
      )}
    </VStack>
  );
};

/** Sequência de dias, moedas e os últimos 7 dias. */
const StreakWidget = (props: WidgetData, env: WidgetEnvironment) => {
  'widget';
  const FG = '#F6EEE1';
  const MUTED = '#B9A491';
  const ACCENT = '#E0B25E';
  const TRACK = '#4A352A';
  const family = env.widgetFamily;
  if (family === 'accessoryInline') return <Text modifiers={[lineLimit(1)]}>{`${props.streak} ${props.labels.days} · ${props.coins}`}</Text>;
  if (family === 'accessoryCircular') {
    return (
      <VStack spacing={0}>
        <Image systemName="flame.fill" size={14} />
        <Text modifiers={[font({ size: 20, weight: 'bold' })]}>{String(props.streak)}</Text>
      </VStack>
    );
  }
  const small = family === 'systemSmall';
  const BG = { type: 'linearGradient' as const, colors: ['#3A2417', '#140D09'], startPoint: { x: 0, y: 0 }, endPoint: { x: 1, y: 1 } };
  return (
    <VStack alignment="leading" spacing={8} modifiers={[padding({ all: 16 }), containerBackground(BG, 'widget'), widgetURL('flipandbrew://')]}>
      <HStack spacing={5}>
        <Image systemName="cup.and.saucer.fill" size={11} color={ACCENT} />
        <Text modifiers={[font({ size: 11, weight: 'bold', design: 'serif' }), foregroundStyle(ACCENT), lineLimit(1)]}>Flip & Brew</Text>
        <Spacer />
        {!small && <Text modifiers={[font({ size: 10 }), foregroundStyle(MUTED), lineLimit(1)]}>{props.labels.streak}</Text>}
      </HStack>
      <Spacer />
      <HStack spacing={8}>
        <Image systemName="flame.fill" size={small ? 26 : 34} color={props.streak > 0 ? '#F09A38' : TRACK} />
        <VStack alignment="leading" spacing={0}>
          <Text modifiers={[font({ size: small ? 26 : 32, weight: 'bold', design: 'serif' }), foregroundStyle(FG), lineLimit(1)]}>{String(props.streak)}</Text>
          <Text modifiers={[font({ size: 11 }), foregroundStyle(MUTED)]}>{props.labels.days}</Text>
        </VStack>
        <Spacer />
        {!small && (
          <VStack alignment="trailing" spacing={0}>
            <Text modifiers={[font({ size: 22, weight: 'bold', design: 'serif' }), foregroundStyle(ACCENT)]}>{String(props.coins)}</Text>
            <Text modifiers={[font({ size: 11 }), foregroundStyle(MUTED)]}>{props.labels.coins}</Text>
          </VStack>
        )}
      </HStack>
      <HStack spacing={small ? 6 : 24}>
        {props.offline.days.map((d, i) => (
          <VStack key={String(i)} spacing={2}>
            <Circle modifiers={[foregroundStyle(d.streak ? ACCENT : TRACK), frame({ width: 11, height: 11 })]} />
            <Text modifiers={[font({ size: 9 }), foregroundStyle(d.today ? ACCENT : MUTED)]}>{d.label}</Text>
          </VStack>
        ))}
      </HStack>
    </VStack>
  );
};

/** A meta de hoje em um anel; no tamanho médio, os últimos 7 dias de tempo offline. */
const GoalWidget = (props: WidgetData, env: WidgetEnvironment) => {
  'widget';
  const FG = '#F6EEE1';
  const MUTED = '#B9A491';
  const ACCENT = '#E0B25E';
  const TRACK = '#4A352A';
  const t = props.today;
  const family = env.widgetFamily;
  if (family === 'accessoryInline') return <Text modifiers={[lineLimit(1)]}>{`${t.minutes}/${t.goal} ${props.labels.minutes}`}</Text>;
  if (family === 'accessoryCircular') {
    return (
      <Gauge value={t.percent / 100} currentValueLabel={<Text>{`${t.percent}`}</Text>} modifiers={[gaugeStyle('circularCapacity')]}>
        <Text>%</Text>
      </Gauge>
    );
  }
  if (family === 'accessoryRectangular') {
    return (
      <VStack alignment="leading" spacing={1}>
        <Text modifiers={[font({ size: 11 }), lineLimit(1)]}>{props.labels.goal}</Text>
        <Text modifiers={[font({ size: 17, weight: 'bold' })]}>{`${t.minutes} / ${t.goal} ${props.labels.minutes}`}</Text>
        <Gauge value={t.percent / 100} modifiers={[gaugeStyle('linearCapacity')]} />
      </VStack>
    );
  }
  const small = family === 'systemSmall';
  const BG = { type: 'linearGradient' as const, colors: ['#3A2417', '#140D09'], startPoint: { x: 0, y: 0 }, endPoint: { x: 1, y: 1 } };
  return (
    <VStack alignment="leading" spacing={6} modifiers={[padding({ all: 16 }), containerBackground(BG, 'widget'), widgetURL('flipandbrew://')]}>
      <HStack spacing={5}>
        <Image systemName="cup.and.saucer.fill" size={11} color={ACCENT} />
        <Text modifiers={[font({ size: 11, weight: 'bold', design: 'serif' }), foregroundStyle(ACCENT), lineLimit(1)]}>Flip & Brew</Text>
        <Spacer />
        {!small && <Text modifiers={[font({ size: 10 }), foregroundStyle(MUTED), lineLimit(1)]}>{props.labels.goal}</Text>}
      </HStack>
      <Spacer />
      <HStack spacing={12}>
        <Gauge value={t.percent / 100} currentValueLabel={<Text modifiers={[foregroundStyle(FG)]}>{`${t.percent}`}</Text>} modifiers={[gaugeStyle('circularCapacity'), tint(ACCENT)]}>
          <Text>%</Text>
        </Gauge>
        <VStack alignment="leading" spacing={1}>
          <Text modifiers={[font({ size: small ? 15 : 18, weight: 'bold', design: 'serif' }), foregroundStyle(FG), lineLimit(1), minimumScaleFactor(0.7)]}>{`${t.minutes}/${t.goal}`}</Text>
          <Text modifiers={[font({ size: 10 }), foregroundStyle(MUTED)]}>{props.labels.minutes}</Text>
        </VStack>
        {!small && <Spacer />}
        {!small && (
          <HStack alignment="bottom" spacing={5}>
            {props.offline.days.map((d, i) => (
              <VStack key={String(i)} spacing={2}>
                <Capsule modifiers={[foregroundStyle(d.today ? ACCENT : d.pct > 0 ? '#8D6038' : TRACK), frame({ width: 9, height: 9 + (d.pct / 100) * 36 })]} />
                <Text modifiers={[font({ size: 9 }), foregroundStyle(d.today ? ACCENT : MUTED)]}>{d.label}</Text>
              </VStack>
            ))}
          </HStack>
        )}
      </HStack>
      <Spacer />
      <Text modifiers={[font({ size: 11 }), foregroundStyle(ACCENT), lineLimit(1), minimumScaleFactor(0.8)]}>{`${props.labels.offlineToday}: ${props.offline.todayText}`}</Text>
    </VStack>
  );
};

/** As missões do dia: uma marca para cada uma. */
const MissionsWidget = (props: WidgetData, env: WidgetEnvironment) => {
  'widget';
  const FG = '#F6EEE1';
  const MUTED = '#B9A491';
  const ACCENT = '#E0B25E';
  const TRACK = '#8A705F';
  const m = props.missions;
  const family = env.widgetFamily;
  if (family === 'accessoryInline') return <Text modifiers={[lineLimit(1)]}>{`${props.labels.missions} ${m.done}/${m.total}`}</Text>;
  if (family === 'accessoryCircular') {
    return (
      <Gauge value={m.total ? m.done / m.total : 0} currentValueLabel={<Text>{`${m.done}`}</Text>} modifiers={[gaugeStyle('circularCapacity')]}>
        <Text>{`/${m.total}`}</Text>
      </Gauge>
    );
  }
  const BG = { type: 'linearGradient' as const, colors: ['#3A2417', '#140D09'], startPoint: { x: 0, y: 0 }, endPoint: { x: 1, y: 1 } };
  return (
    <VStack alignment="leading" spacing={6} modifiers={[padding({ all: 16 }), containerBackground(BG, 'widget'), widgetURL('flipandbrew://')]}>
      <HStack spacing={5}>
        <Image systemName="cup.and.saucer.fill" size={11} color={ACCENT} />
        <Text modifiers={[font({ size: 11, weight: 'bold', design: 'serif' }), foregroundStyle(ACCENT), lineLimit(1)]}>Flip & Brew</Text>
        <Spacer />
      </HStack>
      <Spacer />
      <HStack spacing={8}>
        {Array.from({ length: m.total }, (_, i) => (
          <Image key={String(i)} systemName={i < m.done ? 'checkmark.circle.fill' : 'circle'} size={24} color={i < m.done ? ACCENT : TRACK} />
        ))}
      </HStack>
      <Text modifiers={[font({ size: 28, weight: 'bold', design: 'serif' }), foregroundStyle(FG)]}>{`${m.done} / ${m.total}`}</Text>
      <Text modifiers={[font({ size: 11 }), foregroundStyle(MUTED), lineLimit(1)]}>{props.labels.missions}</Text>
    </VStack>
  );
};

export const FlipQuote = createWidget('FlipQuote', QuoteWidget);
export const FlipBrew = createWidget('FlipBrew', BrewWidget);
export const FlipStreak = createWidget('FlipStreak', StreakWidget);
export const FlipGoal = createWidget('FlipGoal', GoalWidget);
export const FlipMissions = createWidget('FlipMissions', MissionsWidget);
