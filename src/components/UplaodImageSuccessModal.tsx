import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Images } from '../assets';
import CustomProgressBar from './CustomProgressBar';
import { AppTexts } from '../utils/AppTexts';

const { width, height } = Dimensions.get('window');

const UplaodImageSuccessModal = ({ isVisible, onClose }: any) => {
    return (
        <Modal
            visible={isVisible}
            animationType="fade"
            transparent={false}
            onRequestClose={onClose}
        >
            <View style={styles.modalView}>
                
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Image source={Images.close} style={styles.closeIcon} />
                </TouchableOpacity>

                <Image source={Images.success} style={styles.successImage} />

                <Text style={styles.descriptionText}>
                    {AppTexts.faceUploadDescription}
                </Text>

                <CustomProgressBar duration={3000} color={styles.progressBarColor.color} />

            </View>
        </Modal>
    );
};

export default UplaodImageSuccessModal;

const styles = StyleSheet.create({
    modalView: {
        flex: 1,
        justifyContent: 'center',
        paddingTop: height * 0.1,
    },
    closeButton: {
        position: 'absolute',
        top: height * 0.05,
        right: 20,
        padding: 10,
        zIndex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 20,
    },
    closeIcon: {
        width: 20,
        height: 20,
    },
    successImage: {
        width: width * 0.35,
        height: width * 0.35,
        alignSelf: 'center',
        marginBottom: 30,
    },
    descriptionText: {
        textAlign: 'center',
        marginVertical: 25,
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        color: '#333',
    },
    progressBarColor: {
        color: '#000',
    }
});