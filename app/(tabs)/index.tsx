import React, { useState } from 'react';
import { StyleSheet, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, View } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function SuffixSandboxScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [rootWord, setRootWord] = useState('');

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: colors.background }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.headerContainer, { backgroundColor: 'transparent' }]}>
          <Text style={styles.title}>Suffix Sandbox</Text>
          <Text style={styles.subtitle}>Test Hungarian vowel harmony in real-time.</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={styles.label}>Root Noun</Text>
          <TextInput
            style={[styles.input, { color: colors.text, borderColor: colors.border }]}
            placeholder="e.g., ház, ember, könyv"
            placeholderTextColor={colors.tabIconDefault}
            value={rootWord}
            onChangeText={setRootWord}
            autoCapitalize="none"
          />
        </View>

        <View style={[styles.resultsContainer, { backgroundColor: 'transparent' }]}>
          <View style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={styles.caseName}>In (Inessive)</Text>
            <Text style={[styles.caseResult, { color: colors.success }]}>
              {rootWord ? `${rootWord}ban / ben` : '-'}
            </Text>
          </View>

          <View style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={styles.caseName}>Out of (Elative)</Text>
            <Text style={[styles.caseResult, { color: colors.tint }]}>
              {rootWord ? `${rootWord}ból / ből` : '-'}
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
  },
  headerContainer: {
    marginBottom: 32,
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
  card: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    opacity: 0.8,
  },
  input: {
    fontSize: 20,
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    fontWeight: '500',
  },
  resultsContainer: {
    gap: 16,
  },
  resultCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  caseName: {
    fontSize: 16,
    fontWeight: '600',
    opacity: 0.9,
  },
  caseResult: {
    fontSize: 18,
    fontWeight: '800',
  },
});
