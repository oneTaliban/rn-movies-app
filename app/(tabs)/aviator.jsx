import { 
    Dimensions,
    StyleSheet, 
    Text, 
    View,
    TouchableOpacity,
    ScrollView,
    Animated,
    StatusBar,
    Alert,
    Image,
} from "react-native";

import React, { useState, useRef, useEffect } from "react";
import { LinearGradient } from "expo-linear-gradient";
import PagerView from "react-native-pager-view";

import {
  Zap,
  Shield,
  DollarSign,
  Play,
  TrendingUp,
  Clock,
  CheckCircle,
  Star,
  Award,
  Lock,
} from "lucide-react-native";

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { images } from '../../constants/images';

const { width, height } = Dimensions.get("window");

const Aviator = () => {
    const [currentPage, setCurrentPage] = useState(0);
    const [paymentCompleted, setPaymentCompleted] = useState(false);
    const [sessionActive, setSessionActive] = useState(false);
    const [prediction, setPrediction] = useState(null);
    const [timeRemaining, setTimeRemaining] = useState(60);
    const [timingInterval, setTimingInterval] = useState(5000);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;


    useEffect(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        })
      ]).start();
    }, []);

    //Simulated prediction algorithm
    const generatePrediction = () => {
      const baseMultiplier = 1.5 + Math.random() * 3;
      const confidence = 85 + Math.floor(Math.random() * 15);
      const timing  = 15 + Math.floor(Math.random() * 45);

      return {
        multiplier: baseMultiplier.toFixed(2),
        confidence: `${confidence}%`,
        timing: `${timing}s`,
        risk: confidence > 90 ? 'LOW' : 'MEDIUM',
        timestamp: new Date().toLocaleDateString()
      };
    };

    // Starting prediction session
    const startPredictionSession = () => {
      if (!paymentCompleted) {
        setCurrentPage(1);
        return;
      }

      setSessionActive(true);
      setTimeRemaining(300);

      // Generate initial prediction
      setPrediction(generatePrediction());

      // Simulating real time prediction updates
      const predictionInterval = setInterval(() => {
        const rtPrediction = generatePrediction();
        setPrediction(rtPrediction);
        // setTimingInterval(parseInt({...rtPrediction.timing.split('s')[0] * 1000}))
      }, timingInterval);

      //Session timer
      const timerInterval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev) {
            clearInterval(predictionInterval);
            clearInterval(timerInterval);
            setSessionActive(false);
            setPaymentCompleted(false);
            Alert.alert(
              'Session Completed',
              'Your Premium prediction session has ended. Upgrade or renew to continue.',
              [{text: 'OK', style: 'default'}]
            )
            return 0;
          }
          return prev - 1;
        });
      }, 120000);

      return () => {
        clearInterval(predictionInterval);
        clearInterval(timerInterval);
      };
    };

    //Handle Payment 
    const handlePayment = () => {
      Alert.alert(
        'Premium Access', 
        'Unlock premium predictions for $300?',
        [
          {
            text: 'Cancel',
            style: 'cancel'
          },
          {
            text: 'Purchase',
            onPress: () => {
              setTimeout(() => {
                setPaymentCompleted(true);
                setCurrentPage(2);
                Alert.alert(
                  'Welcome to Premium!',
                  'Your prediction session is now active. Start prediction!',
                  [{text: 'Start Predicting', style: 'default'}]
                );
              }, 2000);
            }
          }
        ]
      );
    };

    //Format time for display
    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    //pagination dots components
    const PaginationDots = () => {
      <View style={styles.navigation}>
        {
          [0,1, 2].map((index) => (
            <View
              key={index}
              style={[
                styles.navDot,
                currentPage === index && styles.navDotActive
              ]}
            />
          ))
        }
      </View>
    };

  return (
    <SafeAreaProvider style={styles.container}>
      {/* <StatusBar barStyle='light-content' backgroundColor='#0a0f'></StatusBar> */}

      {/* Animated background */}
      
      <LinearGradient
        colors={['#0a0f2d', '#1a237e', '#303f9f']}
        style={StyleSheet.absoluteFillObject}
        start={{x: 0, y: 0}}
        end={{ x: 1, y:1}}
      ></LinearGradient>

      <PagerView
        style={styles.pager}
        initialPage={0}
        onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)}
      >
        {/* Page 1: Wecome and introduction */}
        <View style={styles.page} key={1}>
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
          >
            <Animated.View
              style={
                [
                  styles.content,
                  {
                    opacity: fadeAnim,
                    transform: [
                      {scale: scaleAnim},
                      {translateY: slideAnim}
                    ]
                  }
                ]
              }
            >
              <View style={styles.header}>
                <Zap size={48} color='#ffd700'></Zap>
                <Text style={styles.title}>Aviator Predictor Pro</Text>
                <Text style={styles.subtitle}>
                  Advanced AI-Powered Prediction Technology
                </Text>
              </View>

              <View style={styles.features}>
                <View style={styles.featureItem}>
                  <TrendingUp size={24} color='#4caf50'></TrendingUp>
                  <Text style={styles.featureText}>95% Accuracy Rate</Text>
                </View>

                <View style={styles.featureItem}>
                  <Clock size={24} color='#2196f3'></Clock>
                  <Text style={styles.featureText}>Real-time Predictions</Text>
                </View>

                <View style={styles.featureItem}>
                  <Shield size={24} color='#ff9800'></Shield>
                  <Text style={styles.featureText}>Risk Management</Text>
                </View>

                <View style={styles.featureItem}>
                  <Award size={24} color='#e91e63'></Award>
                  <Text style={styles.featureText}>Proven Track Record</Text>
                </View>
              </View>

              <View style={styles.stats}>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>$12.4M+</Text>
                  <Text style={styles.statLabel}>Profits</Text>
                </View>

                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>1.5K+</Text>
                  <Text style={styles.statLabel}>Registered subscribers</Text>
                </View>    

                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>53K+</Text>
                  <Text style={styles.statLabel}>Successful Predictions</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => setCurrentPage(1)}
              >
                <Text style={styles.primaryButtonText}>Get Started</Text>
                <Play size={20} color='#00ff00'></Play>
              </TouchableOpacity>
            </Animated.View>
          </ScrollView>
        </View>

        {/* Page 2: payment */}
        <View
          key={2}
          style={styles.page}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.paymentHeader}>
              <Lock size={32} color='#ffd700'></Lock>
              <Text style={styles.paymentTitle}>Premium Access</Text>
              <Text style={styles.paymentSubtitle}>
                Unlock the full power of our prediction algorithm
              </Text>
            </View>

            <View style={styles.pricingCard}>
              <View style={styles.pricingBadge}>
                  <Text style={styles.pricingBadgeText}>MOST POPULAR</Text>
              </View> 

              <Text style={styles.pricingAmount}>$300</Text>
              <Text style={styles.pricingPeriod}>One-Time Payment</Text>

              <View style={styles.benefitsList}>
                <View style={styles.benefitItem}>
                  <CheckCircle size={20} color='#4caf50'></CheckCircle>
                  <Text style={styles.benefitText}>5-Minute Prediction session</Text>
                </View>

                <View style={styles.benefitItem}>
                  <CheckCircle size={20} color='#4caf50'></CheckCircle>
                  <Text style={styles.benefitText}>Real-time Multiplier Predictions</Text>
                </View>

                <View style={styles.benefitItem}>
                  <CheckCircle size={20} color='#4caf50'></CheckCircle>
                  <Text style={styles.benefitText}>95% Accuracy Guarantee</Text>
                </View>

                <View style={styles.benefitItem}>
                  <CheckCircle size={20} color='#4caf50'></CheckCircle>
                  <Text style={styles.benefitText}>Risk Assessment Alerts</Text>
                </View>

                <View style={styles.benefitItem}>
                  <CheckCircle size={20} color='#4caf50'></CheckCircle>
                  <Text style={styles.benefitText}>Priority Support</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.paymentButton}
                onPress={handlePayment}
              >
                <DollarSign size={20} color='#ffd700'></DollarSign>
                <Text style={styles.paymentButtonText}>
                  Purchase Premium Access
                </Text>
              </TouchableOpacity>

              <Text style={styles.securityNote}>
                {/* <Shield size={16} color='#4caf50'></Shield> */}
                Secure payment processing with SSL encryption
              </Text>
            </View>
            
            <View style={styles.testimonials}>
              <Text style={styles.testimonialsTitle}>
                Success Stories
              </Text>

              <View style={styles.testimonialCard}>
                <Text style={styles.testimonialText}>
                  'The predictions were spot on. ROI in first 2 minutes!'
                </Text>
                <Text style={styles.testimonialAuthor}>- Christian M.</Text>
              </View>

              <View style={styles.testimonialCard}>
                <Text style={styles.testimonialText}>
                  'Made $6,300 in my first session! This tool is incredible!'
                </Text>
                <Text style={styles.testimonialAuthor}>- Alex T.</Text>
              </View>     

              <View style={styles.testimonialCard}>
                <Text style={styles.testimonialText}>
                  'Made $10,500 in my first two premium sessions. Try out this tool for sure!'
                </Text>
                <Text style={styles.testimonialAuthor}>- Geoffrey D.</Text>
              </View>                          
            </View>
          </ScrollView>
        </View>

        {/* Page 3: Dashboard */}
        <View
          key={3}
          style={styles.page}
        >
          <ScrollView
            contentContainerStyle={[styles.scrollContent, {flexGrow: 1}]}
          >
            <View style={styles.dashboard}>
              <Image
                source={images.aviator}
                className='w-full h-[230px] mb-5 mx-auto'
              ></Image>
              <View style={styles.dashboardHeader}>
                <Text style={styles.dashboardTitle} >Prediction Dashboard</Text>
                {sessionActive && (
                  <View style={styles.sessionTimer}>
                    <Clock size={16} color='#ffd700'></Clock>
                    <Text style={styles.timerText}>
                      Session: {formatTime(timeRemaining)}
                    </Text>
                  </View>
                )}
              </View>

              {sessionActive && prediction ? (
                <View style={styles.predictionContainer}>
                  <View style={styles.currentPrediction}>
                    <Text style={styles.predictionLabel}>NEXT PREDICTION</Text>
                    <Text style={styles.multiplier}>
                      {prediction.multiplier}x
                    </Text>

                    <View style={styles.predictionDetails}>
                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Confidence</Text>
                        <Text style={styles.detailValue}>
                          {prediction.confidence}
                        </Text>
                      </View>

                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Timing</Text>
                        <Text style={styles.detailValue}>
                          {prediction.timing}
                        </Text>
                      </View>

                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Risk Level</Text>
                        <Text style={[
                          styles.detailValue,
                          prediction.risk === 'LOW' ? styles.lowRisk : styles.mediumRisk
                        ]}>
                          {prediction.risk}
                        </Text>
                      </View>                                            
                    </View>
                  </View>

                  <View style={styles.predictionHistory}>
                    <Text style={styles.historyTitle}>Recent Predictions</Text>
                    {[1, 2, 3].map((item, index) => (
                      <View style={styles.historyItem} key={index}>
                        <Text style={styles.historyTime}>
                          {prediction.timestamp}
                        </Text>
                        <Text style={styles.historyMultiplier}>
                          {(parseFloat(prediction.multiplier) - index * 0.3).toFixed(2)}x
                        </Text>
                        <Text style={ styles.historyResult}>HIT</Text>
                      </View>
                    ))}
                  </View>
                </View>
              ) : (
                <View style={styles.readyContainer}>
                  <Zap size={64} color='#ffd700'></Zap>
                  <Text style={styles.readyTitle}>Ready to Predict</Text>
                  <Text style={styles.readyText}>
                    Start your premium prediction session to get real-time multiplier forecasts
                  </Text>

                  <TouchableOpacity
                    style={styles.startSessionButton}
                    onPress={paymentCompleted ? startPredictionSession : handlePayment}
                  >
                    <Play size={22} color='#0af700'></Play>
                    <Text style={styles.startSessionText}>
                      {paymentCompleted ? 'Start Prediction Session': 'Upgrade to Pro'}
                    </Text>
                  </TouchableOpacity>
                </View>
              ) }

              <View style={styles.performanceStats}>
                <View style={styles.performanceCard}>
                  <Text style={styles.performanceValue}>96.82%</Text>
                  <Text style={styles.performanceLabel}>Accuracy</Text>
                </View>

                <View style={styles.performanceCard}>
                  <Text style={styles.performanceValue}>$0.00</Text>
                  <Text style={styles.performanceLabel}>Stake</Text>
                </View>

                <View style={styles.performanceCard}>
                  <Text style={styles.performanceValue}>$0.00</Text>
                  <Text style={styles.performanceLabel}>Profit</Text>
                </View>

                <View style={styles.performanceCard}>
                  <Text style={styles.performanceValue}>0</Text>
                  <Text style={styles.performanceLabel}>Predictions</Text>
                </View>                                
              </View>
            </View>
          </ScrollView>
        </View>
      </PagerView>

      <PaginationDots />
    </SafeAreaProvider>
  );
};

export default Aviator;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F2D',
        paddingTop: 50,
        paddingBottom: 100,
    },
    // background: {
    //   position: 'absolute',
    //   left: 0,
    //   right: 0,
    //   top: 0,
    //   height: height,
    // },
    pager: {
        flex: 1,
    },
    page: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        padding: 20,
        paddingTop: 60,
        paddingBottom: 30,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between'
    },  
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 20,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#B0BEC5',
        marginTop: 10,
        textAlign: 'center',
        lineHeight: 22,
    },
    features: {
        width: '100%',
        marginBottom: 40,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        padding: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
    },
    featureText: {
        color: '#FFF',
        fontSize: 16,
        marginLeft: 12,
        fontWeight: '500',
    },
    stats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 40,
    },
    statCard: {
        alignItems: 'center',
        padding: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        minWidth: 120,
    },
    statNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 5,
    },
    statLabel: {
        fontSize: 12,
        color: '#B0BEC5',
        textAlign: 'center',
    },
    primaryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FF6F00',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 25,
        marginBottom: 30,
    },
    primaryButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 10,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 30,
    },
    paymentHeader: {
        alignItems: 'center',
        marginBottom: 30,
    },
    paymentTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 15,
    },
    paymentSubtitle: {
        fontSize: 16,
        color: '#B0BEC5',
        marginTop: 5,
        textAlign: 'center',
    },
    pricingCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 20,
        padding: 25,
        marginBottom: 30,
        alignItems: 'center',
    },
    pricingBadge: {
        backgroundColor: '#FF6F00',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 12,
        marginBottom: 15,
    },
    pricingBadgeText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    pricingAmount: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 5,
    },
    pricingPeriod: {
        fontSize: 16,
        color: '#B0BEC5',
        marginBottom: 25,
    },
    benefitsList: {
        width: '100%',
        marginBottom: 25,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    benefitText: {
        color: '#FFF',
        fontSize: 14,
        marginLeft: 10,
        flex: 1,
    },
    paymentButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4CAF50',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 25,
        marginBottom: 15,
        width: '100%',
        justifyContent: 'center',
    },
    paymentButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    securityNote: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: '#4CAF50',
        fontSize: 12,
    },
    testimonials: {
        marginTop: 20,
    },
    testimonialsTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 15,
        textAlign: 'center',
    },
    testimonialCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
    },
    testimonialText: {
        color: '#FFF',
        fontSize: 14,
        fontStyle: 'italic',
        marginBottom: 5,
    },
    testimonialAuthor: {
        color: '#FFD700',
        fontSize: 12,
        fontWeight: 'bold',
    },
    dashboard: {
        flex: 1,
    },
    dashboardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    dashboardTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
    },
    sessionTimer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 215, 0, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 15,
    },
    timerText: {
        color: '#FFD700',
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 5,
    },
    predictionContainer: {
        flex: 1,
    },
    currentPrediction: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 20,
        padding: 25,
        alignItems: 'center',
        marginBottom: 20,
    },
    predictionLabel: {
        color: '#B0BEC5',
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 10,
        letterSpacing: 1,
    },
    multiplier: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 20,
    },
    predictionDetails: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    detailItem: {
        alignItems: 'center',
    },
    detailLabel: {
        color: '#B0BEC5',
        fontSize: 12,
        marginBottom: 5,
    },
    detailValue: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    lowRisk: {
        color: '#4CAF50',
    },
    mediumRisk: {
        color: '#FF9800',
    },
    predictionHistory: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 15,
        padding: 15,
    },
    historyTitle: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    historyItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    historyTime: {
        color: '#B0BEC5',
        fontSize: 12,
    },
    historyMultiplier: {
        color: '#FFD700',
        fontSize: 14,
        fontWeight: 'bold',
    },
    historyResult: {
        color: '#4CAF50',
        fontSize: 12,
        fontWeight: 'bold',
    },
    readyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    readyTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 20,
        marginBottom: 10,
    },
    readyText: {
        fontSize: 16,
        color: '#B0BEC5',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 30,
    },
    startSessionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FF6F00',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 25,
    },
    startSessionText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    performanceStats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 20,
    },
    performanceCard: {
        alignItems: 'center',
        padding: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        minWidth: 80,
    },
    performanceValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 5,
    },
    performanceLabel: {
        fontSize: 12,
        color: '#B0BEC5',
    },
    navigation: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 30,
        paddingTop: 10,
    },
    navDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        marginHorizontal: 4,
    },
    navDotActive: {
        backgroundColor: '#FFD700',
        width: 20,
    },    
});
