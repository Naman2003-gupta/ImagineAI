import { Ionicons } from '@expo/vector-icons';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Import images
const RobotImage = require('../assets/images/Robot.png');
const AiLogo = require('../assets/images/AI LOGO.png');
const ImageGeneratorImg = require('../assets/images/Image Genrator.png');
const CreativeToolImg = require('../assets/images/Creative Tool.png');
const EndOfAccessImg = require('../assets/images/End of Access.png');
const ExcellentSupportImg = require('../assets/images/Excellent support.png');
const AboveAiLogo = require('../assets/images/At Above Ai logo.png');
const BottomAiLogo = require('../assets/images/At Bottom AI logo.png');
const Frame1Img = require('../assets/images/Frame 1.png');

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <Image source={AiLogo} style={styles.logoImage} resizeMode="contain" />
                        <Text style={styles.logoText}>Imagine AI</Text>
                    </View>
                    <TouchableOpacity>
                        <Ionicons name="menu" size={32} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <Text style={styles.heroTitle}>Imagine AI be developer platform</Text>
                    <Text style={styles.heroSubtitle}>
                        Cost effective solution to generate powerful AI photo and art generation. What will you create?
                    </Text>

                    {/* Search/Generate */}
                    <View style={styles.searchContainer}>
                        <TextInput
                            placeholder="Search styles for AI images"
                            style={styles.searchInput}
                            placeholderTextColor="#666"
                        />
                        <TouchableOpacity style={styles.generateButton}>
                            <Text style={styles.generateButtonText}>Generate</Text>
                        </TouchableOpacity>
                    </View>

                    {/* 3D Robot Image & Floating Logos */}
                    <View style={styles.robotImageContainer}>
                        <Image source={RobotImage} style={styles.robotImage} resizeMode="contain" />

                        {/* Item 7: Above/Top-Left */}
                        <Image source={AboveAiLogo} style={styles.floatingLogoTop} resizeMode="contain" />

                        {/* Item 8: Bottom-Right */}
                        <Image source={BottomAiLogo} style={styles.floatingLogoBottom} resizeMode="contain" />
                    </View>
                </View>

                {/* AI Prototypes (Static Image) */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>AI Prototypes</Text>
                    <View style={styles.prototypeContainer}>
                        <Image source={Frame1Img} style={styles.prototypeImageStatic} resizeMode="cover" />
                    </View>
                </View>

                {/* Grid Section */}
                <View style={styles.gridContainer}>
                    <View style={styles.gridItem}>
                        <Image
                            source={ImageGeneratorImg}
                            style={[styles.gridImage, { backgroundColor: '#7B5AFF' }]}
                            resizeMode="contain"
                        />
                        <Text style={styles.gridText}>Image generator</Text>
                    </View>
                    <View style={styles.gridItem}>
                        <Image
                            source={CreativeToolImg}
                            style={[styles.gridImage, { backgroundColor: '#Cce0ff' }]}
                            resizeMode="contain"
                        />
                        <Text style={styles.gridText}>Creative tools</Text>
                    </View>
                    <View style={styles.gridItem}>
                        <Image
                            source={EndOfAccessImg}
                            style={[styles.gridImage, { backgroundColor: '#FFFFFF' }]}
                            resizeMode="contain"
                        />
                        <Text style={styles.gridText}>Ease of access</Text>
                    </View>
                    <View style={styles.gridItem}>
                        <Image
                            source={ExcellentSupportImg}
                            style={[styles.gridImage, { backgroundColor: '#90caf9' }]}
                            resizeMode="cover"
                        />
                        <Text style={styles.gridText}>Excellent support</Text>
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footerContainer}>
                    <View style={styles.footerRow}>
                        <View style={styles.footerCol}>
                            <Text style={styles.footerHeader}>Quick Link</Text>
                            <Text style={styles.footerLink}>About Us</Text>
                            <Text style={styles.footerLink}>Feature</Text>
                            <Text style={styles.footerLink}>Career</Text>
                            <Text style={styles.footerLink}>Contact Us</Text>
                        </View>
                        <View style={styles.footerCol}>
                            <Text style={styles.footerHeader}>Help</Text>
                            <Text style={styles.footerLink}>Customer Support</Text>
                            <Text style={styles.footerLink}>Terms</Text>
                            <Text style={styles.footerLink}>Privacy</Text>
                            <Text style={styles.footerLink}>FAQs</Text>
                        </View>
                        <View style={styles.footerCol}>
                            <Text style={styles.footerHeader}>Download App</Text>
                            <TouchableOpacity style={styles.storeButtonPlaceholder}>
                                <Ionicons name="logo-google-playstore" size={20} color="#000" />
                                <View style={{ marginLeft: 8 }}>
                                    <Text style={{ fontSize: 8, color: '#333' }}>Get it On</Text>
                                    <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Google Play</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.storeButtonPlaceholder}>
                                <Ionicons name="logo-apple" size={20} color="#000" />
                                <View style={{ marginLeft: 8 }}>
                                    <Text style={{ fontSize: 8, color: '#333' }}>Download On The</Text>
                                    <Text style={{ fontSize: 12, fontWeight: 'bold' }}>App Store</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.footerBottom}>
                        <View style={styles.socialIcons}>
                            <Ionicons name="logo-amazon" size={20} color="#aaa" style={{ marginHorizontal: 5 }} />
                            <Ionicons name="logo-windows" size={20} color="#aaa" style={{ marginHorizontal: 5 }} />
                            <Ionicons name="logo-xing" size={20} color="#aaa" style={{ marginHorizontal: 5 }} />
                        </View>
                        <Text style={styles.copyrightText}>© Copyright 2024, all right reserve by Imagine AI</Text>
                    </View>
                </View>

                {/* Spacer for bottom safe area */}
                <View style={{ height: 20 }} />

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#7BC8E6',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 20,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoImage: {
        width: 40,
        height: 40,
        marginRight: 10,
    },
    logoText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    heroSection: {
        marginTop: 20,
        minHeight: 250,
        position: 'relative',
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 10,
        lineHeight: 40,
        width: '60%',
        zIndex: 2,
    },
    heroSubtitle: {
        fontSize: 14,
        color: '#333',
        marginBottom: 20,
        width: '60%',
        lineHeight: 20,
        zIndex: 2,
    },
    searchContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderRadius: 30,
        padding: 5,
        alignItems: 'center',
        marginBottom: 30,
        maxWidth: '90%',
        zIndex: 2,
    },
    searchInput: {
        flex: 1,
        paddingHorizontal: 15,
        fontSize: 14,
        color: '#000',
    },
    generateButton: {
        backgroundColor: '#7c3aed',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
    },
    generateButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    robotImageContainer: {
        position: 'absolute',
        right: -30,
        top: 0,
        width: 200,
        height: 250,
        zIndex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    robotImage: {
        width: '100%',
        height: '100%',
    },
    floatingLogoTop: {
        position: 'absolute',
        top: 20,
        left: 10,
        width: 40,
        height: 40,
    },
    floatingLogoBottom: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        width: 40,
        height: 40,
    },
    section: {
        marginTop: 20,
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 20,
    },
    prototypeContainer: {
        width: '100%',
        borderRadius: 10,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    prototypeImageStatic: {
        width: '100%',
        height: 200,
        borderRadius: 10,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 40,
    },
    gridItem: {
        width: '48%',
        alignItems: 'center',
        marginBottom: 20,
    },
    gridImage: {
        width: '100%',
        aspectRatio: 1.2,
        borderRadius: 10,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1.5,
        borderColor: 'transparent',
    },
    gridText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
    },
    footerContainer: {
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: 20,
        padding: 20,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    footerCol: {
        flex: 1,
    },
    footerHeader: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    footerLink: {
        fontSize: 12,
        color: '#eee',
        marginBottom: 5,
    },
    storeButtonPlaceholder: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 5,
        padding: 5,
        alignItems: 'center',
        marginBottom: 10,
        maxWidth: 120,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginVertical: 10,
    },
    footerBottom: {
        alignItems: 'center',
    },
    socialIcons: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    copyrightText: {
        fontSize: 10,
        color: 'rgba(255,255,255,0.6)',
    },
});