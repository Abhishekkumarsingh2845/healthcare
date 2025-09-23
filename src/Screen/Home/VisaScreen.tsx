import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { FontConstants } from '../../utils/fonts';
import WrapperComponent from '../../Component/WrapperComponent';
import Back from '../../assets/images/arrow-left.svg'

const { width, height } = Dimensions.get('window');


// Replace the require path below with your local image asset path.
// Developer note provided an image at: /mnt/data/Screenshot 2025-09-21 at 11.36.27 PM.png
import Hero from '../../assets/images/NewVisa.svg'
import CustomHeader from '../../Custom/CustomHeader';
import { moderateVerticalScale } from 'react-native-size-matters';

export default function VisaScreen() {
  return (
   <WrapperComponent>
     
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
       
<CustomHeader
         title='New Visa'
         showBackArrow
         titleStyle={{ fontFamily:FontConstants.SemiBold ,fontSize:moderateVerticalScale(16)}}
         />
        <View style={styles.imageWrap}>
           <View style={styles.heroContainer}>
<Hero width={width - 32} height={height * 0.22} style={styles.heroSvg} />
</View>
   
        </View>

        <View style={styles.content}>
          <Text style={styles.heading}>New Visa Requirements for Europe</Text>

          <Text style={styles.paragraph}>
            eVisaPro is a fast-growing name in online and offline visa services, based in Dubai, UAE. Whether you’re applying for a Schengen visa from Dubai, visiting the UK, USA, Canada, New Zealand, or any destination around the world, we’ve got you covered — from selecting the right visa type to form filling, document checks, and submission.
          </Text>

          <Text style={[styles.paragraph, styles.muted]}>Let us handle the process — while you plan the trip of a lifetime.</Text>

          <View style={styles.sectionTitleRow}>
            <View style={styles.sectionAccent} />
            <Text style={styles.sectionTitle}>Popular Visit Visa Destinations</Text>
          </View>

          <Text style={styles.paragraph}>
            At eVisaPro, we offer comprehensive and global visa services in Dubai. From European countries to Far East, and Asia, our visa agents are experts in visit visas processing for almost all countries in the world. We keep our team updated on the latest tourism rules, visa policies, and legal tourist visa requirements of each destination
          </Text>

          <Text style={styles.paragraph}>
            Doing it on your own is possible, but it can be confusing and time-consuming. A small mistake can lead to rejection. Using a visa consultant like eVisaPro can save you time and reduce the chances of error. We handle the paperwork,
          </Text>

          {/* Duplicate section (as in design) */}
          <View style={[styles.sectionTitleRow, { marginTop: 18 }]}>
            <View style={styles.sectionAccent} />
            <Text style={styles.sectionTitle}>Popular Visit Visa Destinations</Text>
          </View>

          <Text style={styles.paragraph}>
            At eVisaPro, we offer comprehensive and global visa services in Dubai. From European countries to Far East, and Asia, our visa agents are experts in visit visas processing for almost all countries in the world. We keep our team updated on the latest tourism rules, visa policies, and legal tourist visa requirements of each destination
          </Text>

          <Text style={[styles.paragraph, { marginBottom: 48 }]}>Doing it on your own is possible, but it can be confusing and time-consuming. A small mistake can lead to rejection. Using a visa consultant like eVisaPro can save you time and reduce the chances of error. We handle the paperwork,</Text>
        </View>
      </ScrollView>
    </WrapperComponent>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    
    top:10
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  back: {
    fontSize: 20,
    color: '#222',
  },
  title: {
    fontSize: 18,
    fontFamily: FontConstants.SemiBold,
    color: '#0B1B2B',
  },
imageWrap: {
paddingHorizontal: 16,

},
heroContainer: {
width: width - 32,
height: (height * 0.22),
borderRadius: 12,
overflow: 'hidden',
},
heroSvg: {
width: '100%',
height: '100%',
},
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  heading: {
    fontSize: 16,
    fontFamily: FontConstants.SemiBold,
    color: '#0B1B2B',
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 13,
    lineHeight: 20,
    color: '#666',
    fontFamily: FontConstants.Regular,
    marginBottom: 12,
  },
  muted: {
    color: '#8A8A8F',
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  sectionAccent: {
    width: 4,
    height: 20,
    backgroundColor: '#2F8BFF',
    borderRadius: 2,
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: FontConstants.SemiBold,
    color: '#0B1B2B',
  },
});
