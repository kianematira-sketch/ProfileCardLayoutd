import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const NewProf = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.imageContainer}>
          <Image
            source={require('../Images/profile.jpg')}
            style={styles.profileImage}
          />
        </View>
        
        <Text style={styles.name}>Andrei Cordova</Text>
        <Text style={styles.description}>
          Network Engineer | Network Administrator
        </Text>
        <Text style={styles.bio}>
          Passionate about Networks.
        </Text>
      </View>

      <View style={styles.contactSection}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        
        <View style={styles.contactItem}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>📧</Text>
          </View>
          <View style={styles.contactText}>
            <Text style={styles.contactLabel}>Email</Text>
            <Text style={styles.contactValue}>2300906@ub.edu.ph</Text>
          </View>
        </View>

        <View style={styles.contactItem}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>📱</Text>
          </View>
          <View style={styles.contactText}>
            <Text style={styles.contactLabel}>Phone</Text>
            <Text style={styles.contactValue}>+63 (945) 991-5215</Text>
          </View>
        </View>

        <View style={styles.contactItem}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>📍</Text>
          </View>
          <View style={styles.contactText}>
            <Text style={styles.contactLabel}>Location</Text>
            <Text style={styles.contactValue}>Bauan, Batangas</Text>
          </View>
        </View>

      </View>

      <TouchableOpacity 
        style={styles.contactButton}
        onPress={() => console.log('Contact button pressed')}
      >
        <Text style={styles.contactButtonText}>Contact Me</Text>
      </TouchableOpacity>

      <View style={styles.spacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#757474ff',
  },
  header: {
    backgroundColor: '#000000ff',
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  imageContainer: {
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 5,
    borderColor: '#fff',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#e0e7ff',
    marginBottom: 12,
  },
  bio: {
    fontSize: 14,
    color: '#e0e7ff',
    textAlign: 'center',
    paddingHorizontal: 30,
    lineHeight: 20,
  },
  contactSection: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#eef2ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  icon: {
    fontSize: 24,
  },
  contactText: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  contactValue: {
    fontSize: 16,
    color: '#1f2937',
    fontWeight: '500',
  },
  contactButton: {
    backgroundColor: '#000000ff',
    marginHorizontal: 20,
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#000000ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  spacing: {
    height: 30,
  },
});

export default NewProf;