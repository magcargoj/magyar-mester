import React, { useState } from 'react';
import { StyleSheet, TextInput, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { Text, View } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

const BACK_VOWELS_SET = new Set(['a', 'á', 'o', 'ó', 'u', 'ú']);
const FRONT_ROUND_SET = new Set(['ö', 'ő', 'ü', 'ű']);
const FRONT_UNROUND_SET = new Set(['e', 'é', 'i', 'í']);

const EXAMPLES = [
  { word: 'ház', translation: 'house' },
  { word: 'sör', translation: 'beer' },
  { word: 'kép', translation: 'picture' },
  { word: 'autó', translation: 'car' },
  { word: 'könyv', translation: 'book' },
  { word: 'kávé', translation: 'coffee' },
];

export default function SuffixSandboxScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [rootWord, setRootWord] = useState('ház');

  const analyzeWord = (word: string) => {
    const normalized = word.toLowerCase();
    const vowels = normalized.match(/[aáoóuúöőüűeéií]/g) || [];
    
    if (vowels.length === 0) {
      return { 
        type: 'No Vowels', 
        harmony: 'neutral', 
        desc: 'This word contains no vowels. Standard rules may not apply.',
        color: colors.tabIconDefault 
      };
    }

    let hasBack = false;
    let hasFrontRound = false;
    let hasFrontUnround = false;

    vowels.forEach(v => {
      if (BACK_VOWELS_SET.has(v)) hasBack = true;
      else if (FRONT_ROUND_SET.has(v)) hasFrontRound = true;
      else if (FRONT_UNROUND_SET.has(v)) hasFrontUnround = true;
    });

    if (hasBack && (hasFrontRound || hasFrontUnround)) {
      return { 
        type: 'Mixed Vowels', 
        harmony: 'back', 
        desc: 'Mixed words contain both front and back vowels. They typically adopt Back Vowel suffixes (e.g. kávé -> kávéban).',
        color: '#F59E0B' // Amber
      };
    } else if (hasBack) {
      return { 
        type: 'Back Vowels (Mély)', 
        harmony: 'back', 
        desc: 'Contains only deep/throat vowels. Takes back vowel suffixes (e.g. -ban, -ból, -nak, -hoz).',
        color: '#EF4444' // Red/Crimson
      };
    } else if (hasFrontRound) {
      return { 
        type: 'Front Rounded (Magas - Ajakkerekítéses)', 
        harmony: 'front-round', 
        desc: 'Contains rounded front vowels. Takes rounded front suffixes when available (e.g. -ben, -ből, -nek, -höz).',
        color: '#10B981' // Emerald Green
      };
    } else {
      return { 
        type: 'Front Unrounded (Magas - Ajakkerekítés nélküli)', 
        harmony: 'front-unround', 
        desc: 'Contains flat/smile front vowels. Takes unrounded front suffixes (e.g. -ben, -ből, -nek, -hez).',
        color: '#06B6D4' // Cyan
      };
    }
  };

  const analysis = analyzeWord(rootWord);

  const getSuffix = (type: string) => {
    if (!rootWord) return '-';
    switch (type) {
      case 'inessive': // -ban / -ben (In)
        return analysis.harmony === 'back' ? `${rootWord}ban` : `${rootWord}ben`;
      case 'elative': // -ból / -ből (Out of)
        return analysis.harmony === 'back' ? `${rootWord}ból` : `${rootWord}ből`;
      case 'allative': // -hoz / -hez / -höz (To)
        if (analysis.harmony === 'back') return `${rootWord}hoz`;
        if (analysis.harmony === 'front-round') return `${rootWord}höz`;
        return `${rootWord}hez`;
      case 'dative': // -nak / -nek (For/To)
        return analysis.harmony === 'back' ? `${rootWord}nak` : `${rootWord}nek`;
      default:
        return '';
    }
  };

  const renderColorCodedWord = (word: string) => {
    if (!word) return <Text style={[styles.placeholderText, { color: colors.tabIconDefault }]}>Type a word...</Text>;
    
    return (
      <View style={styles.colorWordContainer}>
        {word.split('').map((char, index) => {
          const lower = char.toLowerCase();
          let color = colors.text;
          let fontWeight: '400' | 'bold' = '400';
          if (BACK_VOWELS_SET.has(lower)) {
            color = '#EF4444'; // Red for back
            fontWeight = 'bold';
          } else if (FRONT_ROUND_SET.has(lower)) {
            color = '#10B981'; // Green for front-round
            fontWeight = 'bold';
          } else if (FRONT_UNROUND_SET.has(lower)) {
            color = '#06B6D4'; // Cyan for front-unround
            fontWeight = 'bold';
          }
          return (
            <Text key={index} style={[styles.charText, { color, fontWeight }]}>
              {char}
            </Text>
          );
        })}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: colors.background }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Suffix Sandbox</Text>
          <Text style={styles.subtitle}>Explore Hungarian Vowel Harmony rules in real-time.</Text>
        </View>

        {/* Example Selector */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.tabIconDefault }]}>Quick Examples</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.examplesScroll}>
            {EXAMPLES.map((ex) => (
              <TouchableOpacity 
                key={ex.word} 
                style={[
                  styles.exampleBadge, 
                  { 
                    backgroundColor: colors.card, 
                    borderColor: rootWord.toLowerCase() === ex.word ? colors.tint : colors.border 
                  }
                ]}
                onPress={() => setRootWord(ex.word)}
              >
                <Text style={[styles.exampleText, { color: colors.text }]}>{ex.word}</Text>
                <Text style={[styles.exampleSubtext, { color: colors.tabIconDefault }]}>{ex.translation}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Input Section */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={styles.label}>Interactive Input</Text>
          <TextInput
            style={[styles.input, { color: colors.text, borderColor: colors.border }]}
            placeholder="Type any noun..."
            placeholderTextColor={colors.tabIconDefault}
            value={rootWord}
            onChangeText={setRootWord}
            autoCapitalize="none"
          />
          <View style={styles.analysisDisplay}>
            <Text style={styles.analysisLabel}>Analysis: </Text>
            {renderColorCodedWord(rootWord)}
          </View>
        </View>

        {/* Analysis Explanation */}
        {rootWord ? (
          <View style={[styles.explanationCard, { backgroundColor: colors.card, borderColor: analysis.color }]}>
            <Text style={[styles.explanationTitle, { color: analysis.color }]}>{analysis.type}</Text>
            <Text style={[styles.explanationDesc, { color: colors.text }]}>{analysis.desc}</Text>
          </View>
        ) : null}

        {/* Results / Suffix transformations */}
        <View style={styles.resultsContainer}>
          <Text style={[styles.sectionTitle, { color: colors.tabIconDefault }]}>Suffix Cases</Text>
          
          <View style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.caseMeta}>
              <Text style={styles.caseName}>Inessive (-ban / -ben)</Text>
              <Text style={[styles.caseMeaning, { color: colors.tabIconDefault }]}>"In" something</Text>
            </View>
            <Text style={[styles.caseResult, { color: colors.success }]}>{getSuffix('inessive')}</Text>
          </View>

          <View style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.caseMeta}>
              <Text style={styles.caseName}>Elative (-ból / -ből)</Text>
              <Text style={[styles.caseMeaning, { color: colors.tabIconDefault }]}>"Out of" something</Text>
            </View>
            <Text style={[styles.caseResult, { color: colors.tint }]}>{getSuffix('elative')}</Text>
          </View>

          <View style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.caseMeta}>
              <Text style={styles.caseName}>Allative (-hoz / -hez / -höz)</Text>
              <Text style={[styles.caseMeaning, { color: colors.tabIconDefault }]}>"To/Towards" something</Text>
            </View>
            <Text style={[styles.caseResult, { color: '#3B82F6' }]}>{getSuffix('allative')}</Text>
          </View>

          <View style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.caseMeta}>
              <Text style={styles.caseName}>Dative (-nak / -nek)</Text>
              <Text style={[styles.caseMeaning, { color: colors.tabIconDefault }]}>"To/For" someone</Text>
            </View>
            <Text style={[styles.caseResult, { color: '#F59E0B' }]}>{getSuffix('dative')}</Text>
          </View>
        </View>

        {/* Vowel Legend */}
        <View style={[styles.legendCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={styles.legendTitle}>Vowel Harmony Guide</Text>
          
          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: '#EF4444' }]} />
            <Text style={[styles.legendText, { color: colors.text }]}>
              <Text style={{ fontWeight: 'bold' }}>Back Vowels (Mély):</Text> a, á, o, ó, u, ú
            </Text>
          </View>

          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: '#10B981' }]} />
            <Text style={[styles.legendText, { color: colors.text }]}>
              <Text style={{ fontWeight: 'bold' }}>Front Rounded (Magas):</Text> ö, ő, ü, ű
            </Text>
          </View>

          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: '#06B6D4' }]} />
            <Text style={[styles.legendText, { color: colors.text }]}>
              <Text style={{ fontWeight: 'bold' }}>Front Unrounded (Magas):</Text> e, é, i, í
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 40,
    gap: 20,
  },
  headerContainer: {
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    lineHeight: 24,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  examplesScroll: {
    gap: 12,
    paddingVertical: 4,
  },
  exampleBadge: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 90,
  },
  exampleText: {
    fontSize: 16,
    fontWeight: '700',
  },
  exampleSubtext: {
    fontSize: 11,
    marginTop: 2,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    opacity: 0.8,
  },
  input: {
    fontSize: 18,
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    fontWeight: '500',
  },
  analysisDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginTop: 4,
  },
  analysisLabel: {
    fontSize: 16,
    fontWeight: '600',
    opacity: 0.8,
  },
  colorWordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: '600',
  },
  charText: {
    fontSize: 22,
  },
  explanationCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    gap: 6,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  explanationDesc: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.9,
  },
  resultsContainer: {
    gap: 12,
  },
  resultCard: {
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  caseMeta: {
    backgroundColor: 'transparent',
    gap: 2,
  },
  caseName: {
    fontSize: 15,
    fontWeight: '700',
  },
  caseMeaning: {
    fontSize: 12,
  },
  caseResult: {
    fontSize: 18,
    fontWeight: '800',
  },
  legendCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
    marginTop: 8,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    gap: 12,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 14,
    flex: 1,
  },
});
