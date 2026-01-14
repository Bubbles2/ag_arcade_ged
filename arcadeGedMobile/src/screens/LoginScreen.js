// LoginScreen.js
import React, { useState, useCallback, useEffect } from 'react';
import {
    StyleSheet,
    Alert,
    Image,
    View,
    TouchableWithoutFeedback,
    NativeModules,
    NativeEventEmitter,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Buffer } from 'buffer';
import { Layout, Input, Button, Text } from '@ui-kitten/components';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { SearchServices } from '../services/SearchServices';

const { ReactTools } = NativeModules;
const eventEmitter = new NativeEventEmitter(ReactTools);



const LoginScreen = ({ navigation }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [secureTextEntry, setSecureTextEntry] = useState(true);
    const [errors, setErrors] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [isConfigImported, setConfigImported] = useState(false);

    // Listen for file import event
    useEffect(() => {
        const subscription = eventEmitter.addListener('importConfig', (payload) => {
            if (payload.finish) {
                setConfigImported(true);
                console.log('DFX back from picker', payload);
                ReactTools.showToast('File imported successfully');
            }
        });
        return () => subscription.remove();
    }, []);

    // Check if config file exists
    useEffect(() => {
        const checkConfig = async () => {
            try {
                const alreadyImported = await ReactTools.isConfigFileImported();
                if (!alreadyImported) {
                    console.log('Prompting user to pick config file...');
                    ReactTools.askUserPickConfigFile();
                } else {
                    console.log('Config already imported.');
                    setConfigImported(true);
                }
            } catch (err) {
                console.error('Config check failed:', err);
            }
        };
        checkConfig();
    }, []);

    const toggleSecureEntry = useCallback(() => {
        setSecureTextEntry((prev) => !prev);
    }, []);

    const validateForm = () => {
        const newErrors = { username: '', password: '' };
        let valid = true;

        if (!username.trim()) {
            newErrors.username = 'Username is empty';
            valid = false;
        }
        if (!password.trim()) {
            newErrors.password = 'Password is empty';
            valid = false;
        }
        setErrors(newErrors);
        return valid;
    };

    const handleLogin = async () => {
        if (!validateForm()) return;

        setLoading(true);
        try {
            const config = await ReactTools.getSwaggerConfig();
            console.log('Loaded Config:', config.baseUrl);
            await AsyncStorage.setItem('baseUrl', config.baseUrl);

            const auth = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');
            await AsyncStorage.setItem('auth', auth);

            const data = await SearchServices.fetchAppStatus();
            console.log('✅ Status fetched:', data?.status);

            if (data?.ServerStatus?.airsStatus === 'OK') {
                navigation.replace('dashboard');
            } else {
                Alert.alert('Error', 'Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to connect to the service.');
        } finally {
            setLoading(false);
        }
    };

    const renderCaption = (text) => (
        <View style={styles.captionContainer}>
            <Text style={styles.captionText}>{text}</Text>
        </View>
    );

    return (
        <Layout style={styles.container}>
            <Image
                resizeMode="contain"
                source={require('../assets/logo_arcade_ged.png')}
                style={styles.image}
            />
            <Input
                label="Username"
                style={styles.input}
                placeholder="Enter your username"
                value={username}
                status={errors.username ? 'warning' : 'primary'}
                onChangeText={(text) => setUsername(text)}
                caption={errors.username ? renderCaption(errors.username) : null}
                keyboardType="default"
                autoCapitalize="none"
                textContentType="username"
                returnKeyType="next"
            />
            <Input
                label="Password"
                style={styles.input}
                placeholder="Enter your password"
                value={password}
                status={errors.password ? 'warning' : 'primary'}
                onChangeText={(text) => setPassword(text)}
                accessoryRight={() => (
                    <TouchableWithoutFeedback onPress={toggleSecureEntry}>
                        <Icon name={secureTextEntry ? 'visibility' : 'visibility-off'} size={24} color="#8F9BB3" />
                    </TouchableWithoutFeedback>
                )}
                secureTextEntry={secureTextEntry}
                caption={errors.password ? renderCaption(errors.password) : null}
                textContentType="password"
                returnKeyType="done"
            />
            <Button
                style={styles.button}
                onPress={handleLogin}
                disabled={loading || !isConfigImported}
            >
                {loading ? 'Signing In...' : 'Sign In'}
            </Button>
        </Layout>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    input: {
        marginBottom: 16,
    },
    button: {
        marginTop: 8,
    },
    image: {
        width: 300,
        height: 200,
        marginBottom: 60,
        alignSelf: 'center',
    },
    captionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    captionText: {
        fontSize: 12,
        fontWeight: '400',
        fontFamily: 'opensans-regular',
        color: '#8F9BB3',
    },
});

export default LoginScreen;
