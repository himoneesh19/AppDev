import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import profilePhoto from '../assets/images/profile-photo.png';
import { Avatar, PrimaryButton, StatRow } from '../src/components';

type DeveloperProfile = {
  name: string;
  role: string;
  skills: string[];
  gitHubUrl: string;
  activeLearningGoal: string;
};

const developerProfile: DeveloperProfile = {
  name: 'Himoneesh Sharma',
  role: 'React Native Developer',
  skills: ['TypeScript', 'Expo Router', 'React Native', 'GitHub'],
  gitHubUrl: 'https://github.com/himoneesh19',
  activeLearningGoal: 'Build polished mobile apps with Expo and TypeScript',
};

export default function DeveloperProfileScreen() {
  const [bio, setBio] = useState('');
  const characterCount = bio.length;
  const isSaveDisabled = characterCount < 20;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <View style={styles.card}>
            <View style={styles.headerRow}>
              <Avatar imageUrl={profilePhoto} size={72} />
              <View style={styles.headerTextWrap}>
                <Text style={styles.name}>{developerProfile.name}</Text>
                <Text style={styles.role}>{developerProfile.role}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <StatRow label="GitHub" value={developerProfile.gitHubUrl} />
            <StatRow label="Learning" value={developerProfile.activeLearningGoal} />

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skillsWrap}>
              {developerProfile.skills.map((skill) => (
                <View key={skill} style={styles.skillChip}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Bio</Text>
            <TextInput
              style={styles.bioInput}
              value={bio}
              onChangeText={setBio}
              placeholder="Tell us about your developer journey"
              multiline
              maxLength={160}
            />
            <Text style={styles.counter}>{characterCount}/160</Text>

            <View style={styles.actionsRow}>
              <PrimaryButton
                title="Open GitHub"
                onPress={() => Linking.openURL(developerProfile.gitHubUrl)}
                disabled={false}
              />
              <Pressable
                onPress={() => {}}
                disabled={isSaveDisabled}
                style={[styles.saveButton, isSaveDisabled && styles.saveButtonDisabled]}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8fafc',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    maxWidth: 380,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTextWrap: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  role: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    backgroundColor: '#eff6ff',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  skillText: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: '600',
  },
  bioInput: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 92,
    textAlignVertical: 'top',
    marginBottom: 6,
  },
  counter: {
    color: '#64748b',
    fontSize: 12,
    marginBottom: 12,
    textAlign: 'right',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#2563eb',
    opacity: 1,
  },
  saveButtonDisabled: {
    backgroundColor: '#9ca3af',
    opacity: 0.7,
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});