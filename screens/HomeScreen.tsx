import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const COURSES = ['Starters', 'Mains', 'Desserts', 'Beverages'];

interface MenuItem {
  id: number;
  name: string;
  desc: string;
  course: string;
  price: number;
}

interface HomeScreenProps {
  menuItems: MenuItem[];
  calculateAverage: (course: string) => number;
}

export default function HomeScreen({ menuItems, calculateAverage }: HomeScreenProps) {
  const total = menuItems.length;
  const avgPrice = total > 0 
    ? (menuItems.reduce((sum, item) => sum + item.price, 0) / total).toFixed(0)
    : '0';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Ionicons name="restaurant" size={32} color="#FFF" />
            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>Christoffel Dashboard</Text>
              <Text style={styles.headerSubtitle}>Gourmet Menu Management</Text>
            </View>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons name="fast-food" size={24} color="#FCD34D" />
              <Text style={styles.statLabel}>Total Dishes</Text>
              <Text style={styles.statValue}>{total}</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="trending-up" size={24} color="#86EFAC" />
              <Text style={styles.statLabel}>Avg Price</Text>
              <Text style={styles.statValue}>R{avgPrice}</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="flame" size={24} color="#FDBA74" />
              <Text style={styles.statLabel}>Categories</Text>
              <Text style={styles.statValue}>{COURSES.length}</Text>
            </View>
          </View>
        </View>

        <View style={styles.menuContainer}>
          {total === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="restaurant-outline" size={80} color="#FB923C" />
              <Text style={styles.emptyTitle}>Menu is Empty</Text>
              <Text style={styles.emptyText}>Start creating your signature dishes!</Text>
            </View>
          ) : (
            COURSES.map(course => {
              const items = menuItems.filter(i => i.course === course);
              if (items.length === 0) return null;
              const avg = calculateAverage(course);

              return (
                <View key={course} style={styles.courseSection}>
                  <View style={styles.courseHeader}>
                    <View>
                      <Text style={styles.courseTitle}>{course}</Text>
                      <Text style={styles.courseCount}>{items.length} dishes</Text>
                    </View>
                    <View style={styles.courseAvg}>
                      <Text style={styles.courseAvgText}>Avg: R{avg.toFixed(2)}</Text>
                    </View>
                  </View>

                  {items.map(item => (
                    <View key={item.id} style={styles.dishCard}>
                      <Text style={styles.dishName}>{item.name}</Text>
                      <Text style={styles.dishDesc}>{item.desc}</Text>
                      <View style={styles.dishPrice}>
                        <Ionicons name="cash" size={16} color="#16A34A" />
                        <Text style={styles.dishPriceText}>R{item.price.toFixed(2)}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7ED',
  },
  header: {
    backgroundColor: '#EA580C',
    padding: 20,
    paddingBottom: 30,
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
    color: '#FED7AA',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 15,
    padding: 12,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    color: '#FED7AA',
    marginTop: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 2,
  },
  menuContainer: {
    padding: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    backgroundColor: '#FFF',
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FED7AA',
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 10,
  },
  courseSection: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#FED7AA',
  },
  courseHeader: {
    backgroundColor: '#EA580C',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  courseCount: {
    fontSize: 12,
    color: '#FED7AA',
    marginTop: 4,
  },
  courseAvg: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  courseAvgText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  dishCard: {
    padding: 20,
    backgroundColor: '#FFF7ED',
    borderBottomWidth: 2,
    borderBottomColor: '#FED7AA',
  },
  dishName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  dishDesc: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 12,
    lineHeight: 20,
  },
  dishPrice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dishPriceText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#16A34A',
  },
});