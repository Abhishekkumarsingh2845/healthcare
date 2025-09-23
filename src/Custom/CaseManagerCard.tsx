import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { FontConstants } from '../utils/fonts';
import { moderateScale } from 'react-native-size-matters';
import { deviceWidth } from '../utils/responsive';

interface CaseManagerProps {
  image: string;
  name: string;
  role: string;
  EmailIcon: React.ReactNode;     
  CallIcon: React.ReactNode;
  WhatsAppIcon: React.ReactNode;
  onEmail?: () => void;
  onCall?: () => void;
  onWhatsApp?: () => void;
  variant?: 'button' | 'inline';  // ✅ dono variants ke liye
}

const CaseManagerCard: React.FC<CaseManagerProps> = ({ 
  image, name, role, 
  EmailIcon, CallIcon, WhatsAppIcon, 
  onEmail, onCall, onWhatsApp,
  variant = 'button'
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Case Manager</Text>

      {/* Profile Row */}
      <View style={styles.row}>
        <Image source={{ uri: image }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.role}>{role}</Text>
        </View>
      </View>

      {variant === "button" ? (
        <>
          {/* Email + Call */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.outlineEmailBtn} onPress={onEmail}>
              {EmailIcon}
              <Text style={styles.outlineEmailText}>Email</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.outlineBtn} onPress={onCall}>
              {CallIcon}
              <Text style={styles.outlineText}>Call</Text>
            </TouchableOpacity>
          </View>

          {/* WhatsApp */}
          <TouchableOpacity style={styles.whatsappBtn} onPress={onWhatsApp}>
            {WhatsAppIcon}
            <Text style={styles.whatsappText}>WhatsApp</Text>
          </TouchableOpacity>
        </>
      ) : (
        /* ✅ Inline Variant */
        <View style={styles.inlineRow}>
          <TouchableOpacity onPress={onEmail} style={styles.inlineItem}>
            {EmailIcon}
            <Text style={styles.inlineText}>Email</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onCall} style={styles.inlineItem}>
            {CallIcon}
            <Text style={styles.inlineText}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onWhatsApp} style={styles.inlineItem}>
            {WhatsAppIcon}
            <Text style={styles.inlineText}>WhatsApp</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginTop: 20, width: deviceWidth * 0.55 },
  title: {
    fontFamily: FontConstants.SemiBold,
    fontSize: moderateScale(16),
    marginBottom: 10
  },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 10 },
  name: { fontSize: moderateScale(14), fontFamily: FontConstants.Medium },
  role: { fontSize: moderateScale(12), color: '#6C757D' },

  /** ✅ Button Variant Styles */
  actions: { flexDirection: 'row', marginBottom: 10, gap: 10 ,left:50},
  outlineBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1, borderColor: '#E0E0E0',
    borderRadius: 10, paddingVertical: 10, gap: 6
  },
  outlineEmailBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1, borderColor: '#E0E0E0',
    borderRadius: 10, paddingVertical: 10, gap: 6,
    backgroundColor: '#263741'
  },
  outlineText: {
    fontSize: moderateScale(13),
    fontFamily: FontConstants.Medium,
    color: '#000'
  },
  outlineEmailText: {
    fontSize: moderateScale(13),
    fontFamily: FontConstants.Medium,
    color: '#fff'
  },
  whatsappBtn: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10, paddingVertical: 8,
    backgroundColor: '#263741', gap: 6,
    marginBottom: 30,
    left:50
  },
  whatsappText: {
    fontSize: moderateScale(13),
    fontFamily: FontConstants.Medium,
    color: '#fff'
  },

  /** ✅ Inline Variant Styles */
  inlineRow: { flexDirection: 'row', gap: 16 ,left:50},
  inlineItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  inlineText: {
    fontSize: moderateScale(13),
    fontFamily: FontConstants.Regular,
    color: '#263741'
  }
});

export default CaseManagerCard;
