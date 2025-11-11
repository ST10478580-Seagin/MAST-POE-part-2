import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import WelcomeScreen from './screens/WelcomeScreen';
import HomeScreen from './screens/HomeScreen';
import ManageMenuScreen from './screens/ManageMenuScreen';
import FilterScreen from './screens/FilterScreen';

// Types
interface MenuItem {
  id: number;
  name: string;
  desc: string;
  course: string;
  price: number;
}

// Sample data
const SAMPLE_DISHES: MenuItem[] = [
  {
    id: 1,
    name: 'Pan-Seared Scallops',
    desc: 'Fresh sea scallops with cauliflower purée, crispy pancetta, and brown butter sauce',
    course: 'Starters',
    price: 185.00
  },
  {
    id: 2,
    name: 'Truffle Mushroom Risotto',
    desc: 'Creamy arborio rice with wild mushrooms, fresh truffle shavings, and aged parmesan',
    course: 'Starters',
    price: 165.00
  },
  {
    id: 3,
    name: 'Grilled Beef Fillet',
    desc: 'Prime aged beef fillet, rosemary roasted potatoes, seasonal vegetables, red wine jus',
    course: 'Mains',
    price: 345.00
  },
  {
    id: 4,
    name: 'Butter Chicken Curry',
    desc: 'Tender chicken in rich tomato cream sauce with aromatic spices, served with naan bread',
    course: 'Mains',
    price: 225.00
  },
  {
    id: 5,
    name: 'Pan-Fried Linefish',
    desc: 'Fresh local linefish, lemon butter sauce, herb-roasted vegetables, creamy mash',
    course: 'Mains',
    price: 285.00
  },
  {
    id: 6,
    name: 'Chocolate Lava Cake',
    desc: 'Warm molten chocolate center, vanilla bean ice cream, fresh berries, chocolate sauce',
    course: 'Desserts',
    price: 95.00
  },
  {
    id: 7,
    name: 'Crème Brûlée',
    desc: 'Classic vanilla custard with caramelized sugar crust and fresh strawberries',
    course: 'Desserts',
    price: 85.00
  },
  {
    id: 8,
    name: 'Craft Cocktail',
    desc: 'Signature mixology creation with premium spirits and fresh ingredients',
    course: 'Beverages',
    price: 110.00
  }
];

const Tab = createBottomTabNavigator();

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(SAMPLE_DISHES);
  const [showWelcome, setShowWelcome] = useState(true);

  const handleAddItem = (newItem: Omit<MenuItem, 'id'>) => {
    setMenuItems([...menuItems, { ...newItem, id: Date.now() }]);
  };

  const handleRemoveItem = (id: number) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const calculateAverage = (course: string): number => {
    const items = menuItems.filter(i => i.course === course);
    if (items.length === 0) return 0;
    const sum = items.reduce((acc, i) => acc + i.price, 0);
    return sum / items.length;
  };

  if (showWelcome) {
    return <WelcomeScreen onComplete={() => setShowWelcome(false)} />;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }: { focused: boolean; color: string; size: number }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Manage') {
              iconName = focused ? 'create' : 'create-outline';
            } else {
              iconName = focused ? 'search' : 'search-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#EA580C',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home">
          {(props: any) => (
            <HomeScreen 
              {...props} 
              menuItems={menuItems}
              calculateAverage={calculateAverage}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Manage">
          {(props: any) => (
            <ManageMenuScreen 
              {...props} 
              menuItems={menuItems}
              onAddItem={handleAddItem}
              onRemoveItem={handleRemoveItem}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Browse">
          {(props: any) => (
            <FilterScreen 
              {...props} 
              menuItems={menuItems}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}