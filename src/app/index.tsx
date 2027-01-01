import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.location}>📍 Hostel Block A</Text>
        </View>
        <Text style={styles.tagline}>Ready for your next class</Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        keyboardShouldPersistTaps="handled">
        <TextInput
          style={styles.search}
          placeholder="Search notebooks, snacks, bottles..."
          placeholderTextColor="#5F6B66"
          accessibilityLabel="Search campus essentials"
          returnKeyType="search"
        />

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Stationery before a quiz, snacks for a late night, or a lamp for your room. Find your
          campus essentials in one place.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#14532D',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  location: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  tagline: {
    color: '#DCFCE7',
    fontSize: 16,
    marginTop: 4,
  },
  body: {
    flex: 1,
    backgroundColor: '#FAFAF5',
  },
  bodyContent: {
    padding: 20,
    paddingBottom: 40,
  },
  search: {
    backgroundColor: '#FFFFFF',
    borderColor: '#7A8781',
    borderRadius: 12,
    borderWidth: 1,
    color: '#1C2521',
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  sectionTitle: {
    color: '#1C2521',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 28,
  },
  sectionIntro: {
    color: '#45514B',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 8,
  },
});
