import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

interface Tab {
  id: string;
  label: string;
  icon: string;
}

const BottomNavigation: React.FC<BottomTabBarProps> = ({
  state,
  navigation,
}) => {
  const tabs: Tab[] = [
    { id: 'Puntos', label: 'Puntos', icon: 'map-marker-multiple' },
    { id: 'Rutas', label: 'Rutas', icon: 'routes' },
    { id: 'Dashboard', label: 'Dashboard', icon: 'chart-box' },
    { id: 'IniciarRuta', label: 'Iniciar ruta', icon: 'play-circle' },
    { id: 'Home', label: 'Home', icon: 'home' },
  ];

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tab = tabs[index];

        const onPress = () => {
          if (!isFocused) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            style={[
              styles.tabButton,
              isFocused && styles.activeTab,
            ]}
            onPress={onPress}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name={tab.icon as any}
              size={24}
              color={isFocused ? '#FFFFFF' : '#666666'}
            />
            <Text
              style={[
                styles.tabLabel,
                isFocused && styles.activeLabel,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#44A449',
    paddingBottom: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  activeTab: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 4,
    color: '#666666',
    textAlign: 'center',
  },
  activeLabel: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default BottomNavigation;