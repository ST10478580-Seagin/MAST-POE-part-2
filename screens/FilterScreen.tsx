import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput,
  TouchableOpacity,
  SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const COURSES = ['Starters', 'Mains', 'Desserts', 'Beverages'];

interface MenuItem {
  id: number;
  name: string;
  desc: string;
  course: string;
  price: number;
}

interface FilterScreenProps {
  menuItems: MenuItem[];
}

export default function FilterScreen({ menuItems }: FilterScreenProps) {
  const [filterCourse, setFilterCourse] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = filterCourse === 'All' 
    ? menuItems.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : menuItems.filter(item => 
        item.course === filterCourse && 
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Ionicons name="people" size={32} color="#FFF" />
            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>Guest Menu Browser</Text>
              <Text style={styles.headerSubtitle}>Filter and explore our culinary offerings</Text>
            </View>
          </View>

          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#06B6D4" />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search for a dish..."
              placeholderTextColor="#94A3B8"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="#94A3B8" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                filterCourse === 'All' && styles.filterButtonActive
              ]}
              onPress={() => setFilterCourse('All')}
            >
              <Text style={[
                styles.filterButtonText,
                filterCourse === 'All' && styles.filterButtonTextActive
              ]}>
                All Dishes ({menuItems.length})
              </Text>
            </TouchableOpacity>

            {COURSES.map(course => {
              const count = menuItems.filter(i => i.course === course).length;
              return (
                <TouchableOpacity
                  key={course}
                  style={[
                    styles.filterButton,
                    filterCourse === course && styles.filterButtonActive
                  ]}
                  onPress={() => setFilterCourse(course)}
                >
                  <Text style={[
                    styles.filterButtonText,
                    filterCourse === course && styles.filterButtonTextActive
                  ]}>
                    {course} ({count})
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.resultsContainer}>
          <View style={styles.resultsHeader}>
            <Ionicons name="bar-chart" size={20} color="#06B6D4" />
            <Text style={styles.resultsText}>
              Showing {filtered.length} of {menuItems.length} {filtered.length === 1 ? 'dish' : 'dishes'}
            </Text>
          </View>

          {filtered.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={64} color="#A5F3FC" />
              <Text style={styles.emptyTitle}>No dishes found</Text>
              <Text style={styles.emptyText}>Try a different search term or filter</Text>
            </View>
          ) : (
            filtered.map(item => (
              <View key={item.id} style={styles.dishCard}>
                <View style={styles.dishHeader}>
                  <View style={styles.courseBadge}>
                    <Text style={styles.courseBadgeText}>{item.course}</Text>
                  </View>
                </View>
                <Text style={styles.dishName}>{item.name}</Text>
                <Text style={styles.dishDesc}>{item.desc}</Text>
                <View style={styles.dishFooter}>
                  <View style={styles.priceContainer}>
                    <Ionicons name="cash" size={18} color="#16A34A" />
                    <Text style={styles.dishPrice}>R{item.price.toFixed(2)}</Text>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECFEFF',
  },
  header: {
    backgroundColor: '#0891B2',
    padding: 20,
    paddingBottom: 25,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginBottom: 20,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#A5F3FC',
    marginTop: 4,
  },
  searchBar: {
    backgroundColor: '#FFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 15,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  filterContainer: {
    padding: 15,
    paddingTop: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#A5F3FC',
    backgroundColor: '#FFF',
  },
  filterButton: {
    backgroundColor: '#CFFAFE',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    marginRight: 10,
  },
  filterButtonActive: {
    backgroundColor: '#06B6D4',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0891B2',
  },
  filterButtonTextActive: {
    color: '#FFF',
  },
  resultsContainer: {
    padding: 20,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  resultsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    backgroundColor: '#FFF',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#A5F3FC',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 20,
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },
  dishCard: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#A5F3FC',
  },
  dishHeader: {
    marginBottom: 12,
  },
  courseBadge: {
    backgroundColor: '#06B6D4',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  courseBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  dishName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
  },
  dishDesc: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 15,
  },
  dishFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dishPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#16A34A',
  },
});