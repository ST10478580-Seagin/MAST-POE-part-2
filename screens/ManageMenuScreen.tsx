import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity,
  SafeAreaView,
  Alert 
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

interface ManageMenuScreenProps {
  menuItems: MenuItem[];
  onAddItem: (item: Omit<MenuItem, 'id'>) => void;
  onRemoveItem: (id: number) => void;
}

export default function ManageMenuScreen({ menuItems, onAddItem, onRemoveItem }: ManageMenuScreenProps) {
  const [form, setForm] = useState({
    name: '',
    desc: '',
    course: 'Starters',
    price: ''
  });

  const handleSubmit = () => {
    if (!form.name.trim() || !form.desc.trim() || !form.price) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }
    
    const priceValue = parseFloat(form.price);
    if (isNaN(priceValue) || priceValue <= 0) {
      Alert.alert('Error', 'Please enter a valid price!');
      return;
    }

    onAddItem({
      name: form.name,
      desc: form.desc,
      course: form.course,
      price: priceValue
    });

    setForm({ name: '', desc: '', course: 'Starters', price: '' });
    Alert.alert('Success', 'Dish added successfully!');
  };

  const handleRemove = (id: number, name: string) => {
    Alert.alert(
      'Confirm Delete',
      `Remove "${name}" from menu?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onRemoveItem(id) }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Ionicons name="create" size={32} color="#FFF" />
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Manage Menu Items</Text>
            <Text style={styles.headerSubtitle}>Add new dishes and remove existing ones</Text>
          </View>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>Add New Dish</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>DISH NAME</Text>
            <TextInput
              style={styles.input}
              value={form.name}
              onChangeText={(text) => setForm({...form, name: text})}
              placeholder="e.g., Truffle Risotto"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>DESCRIPTION</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={form.desc}
              onChangeText={(text) => setForm({...form, desc: text})}
              placeholder="Describe the flavors, ingredients..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>COURSE CATEGORY</Text>
            <View style={styles.courseButtons}>
              {COURSES.map(c => (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.courseButton,
                    form.course === c && styles.courseButtonActive
                  ]}
                  onPress={() => setForm({...form, course: c})}
                >
                  <Text style={[
                    styles.courseButtonText,
                    form.course === c && styles.courseButtonTextActive
                  ]}>
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>PRICE (ZAR)</Text>
            <View style={styles.priceInput}>
              <Text style={styles.currency}>R</Text>
              <TextInput
                style={styles.priceField}
                value={form.price}
                onChangeText={(text) => setForm({...form, price: text})}
                placeholder="0.00"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
              />
            </View>
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Ionicons name="add-circle" size={24} color="#FFF" />
            <Text style={styles.submitButtonText}>Add Dish to Menu</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.itemsContainer}>
          <View style={styles.itemsHeader}>
            <Ionicons name="fast-food" size={28} color="#9333EA" />
            <View style={styles.itemsHeaderText}>
              <Text style={styles.itemsTitle}>Current Menu Items</Text>
              <Text style={styles.itemsSubtitle}>Tap the remove button to delete dishes</Text>
            </View>
          </View>

          {menuItems.length === 0 ? (
            <View style={styles.emptyItems}>
              <Text style={styles.emptyItemsText}>No items yet. Add your first dish above!</Text>
            </View>
          ) : (
            menuItems.map(item => (
              <View key={item.id} style={styles.itemCard}>
                <View style={styles.itemContent}>
                  <View style={styles.courseBadge}>
                    <Text style={styles.courseBadgeText}>{item.course}</Text>
                  </View>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDesc} numberOfLines={2}>{item.desc}</Text>
                </View>
                <View style={styles.itemActions}>
                  <Text style={styles.itemPrice}>R{item.price.toFixed(2)}</Text>
                  <TouchableOpacity 
                    style={styles.deleteButton}
                    onPress={() => handleRemove(item.id, item.name)}
                  >
                    <Ionicons name="close" size={20} color="#FFF" />
                  </TouchableOpacity>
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
    backgroundColor: '#FAF5FF',
  },
  header: {
    backgroundColor: '#9333EA',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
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
    color: '#E9D5FF',
    marginTop: 4,
  },
  formContainer: {
    backgroundColor: '#FFF',
    margin: 20,
    padding: 20,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#E9D5FF',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
    letterSpacing: 1,
  },
  input: {
    borderWidth: 2,
    borderColor: '#E9D5FF',
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    color: '#1F2937',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  courseButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  courseButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#F3E8FF',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  courseButtonActive: {
    backgroundColor: '#9333EA',
  },
  courseButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7E22CE',
  },
  courseButtonTextActive: {
    color: '#FFF',
  },
  priceInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E9D5FF',
    borderRadius: 15,
    paddingLeft: 15,
  },
  currency: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6B7280',
    marginRight: 5,
  },
  priceField: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: '#1F2937',
  },
  submitButton: {
    backgroundColor: '#9333EA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 15,
    gap: 10,
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemsContainer: {
    backgroundColor: '#FFF',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#E9D5FF',
  },
  itemsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginBottom: 20,
  },
  itemsHeaderText: {
    flex: 1,
  },
  itemsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  itemsSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  emptyItems: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  emptyItemsText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  itemCard: {
    backgroundColor: '#FAF5FF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: '#E9D5FF',
  },
  itemContent: {
    flex: 1,
  },
  courseBadge: {
    backgroundColor: '#9333EA',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  courseBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 6,
  },
  itemDesc: {
    fontSize: 14,
    color: '#6B7280',
  },
  itemActions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginLeft: 15,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#16A34A',
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});