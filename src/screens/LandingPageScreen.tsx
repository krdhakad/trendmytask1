import React, { useEffect, useState } from "react";
import { View, FlatList, Image, TouchableOpacity, Text, ToastAndroid, StyleSheet } from "react-native";
import ProgressLoader from "../components/CustomProgressBar";
import { Images } from "../assets";
import { AppTexts } from "../utils/AppTexts";
import { useNavigation } from "@react-navigation/native";

export default function LandingPageScreen({ navigation }: Props) {

    useEffect(() => {
        const timer = setTimeout(() => {
          navigation.navigate("FashionAdvisor");
        }, 3000); 
    
        return () => clearTimeout(timer);
      }, [navigation]);

  return (
    <View style={styles.header}>
        <Image
        source={Images.splash}
        style={styles.image}
        />
        <Text style={styles.LoadingText}>{AppTexts.splashLoading}</Text>
      <ProgressLoader duration={3000} color="#000"/>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flex: 1, padding: 10,alignItems:"center",justifyContent:"center", },
  image: {width:300,height:300,borderRadius:8,marginBottom:20,resizeMode:"contain"},
  LoadingText:{fontSize:18,fontWeight:'bold',marginTop:80,marginBottom:20}
});

