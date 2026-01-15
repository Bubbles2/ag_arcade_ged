import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomNavigation, BottomNavigationTab, Icon, IconElement } from '@ui-kitten/components';
import DashboardScreen from '../screens/DashboardScreen';
import SearchScreen from '../screens/SearchScreen';
import ContactsListScreen from '../screens/ContactsListScreen';

const { Navigator, Screen } = createBottomTabNavigator();

const PersonIcon = (props: any): IconElement => (
    <Icon {...props} name='person-outline' />
);

const SearchIcon = (props: any): IconElement => (
    <Icon {...props} name='search-outline' />
);

const HomeIcon = (props: any): IconElement => (
    <Icon {...props} name='home-outline' />
);

const BottomTabBar = ({ navigation, state }: any) => (
    <BottomNavigation
        selectedIndex={state.index}
        onSelect={index => navigation.navigate(state.routeNames[index])}>
        <BottomNavigationTab title='DASHBOARD' icon={HomeIcon} />
        <BottomNavigationTab title='SEARCH' icon={SearchIcon} />
        <BottomNavigationTab title='CONTACTS' icon={PersonIcon} />
    </BottomNavigation>
);

const MainTabNavigator = () => (
    <Navigator tabBar={props => <BottomTabBar {...props} />} screenOptions={{ headerShown: false }}>
        <Screen name='Dashboard' component={DashboardScreen} />
        <Screen name='Search' component={SearchScreen} />
        <Screen name='Contacts' component={ContactsListScreen} />
    </Navigator>
);

export default MainTabNavigator;
