import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Pressable, Dimensions, Image } from 'react-native';
import * as ImagePicker from "react-native-image-picker";
import UplaodImageSuccessModal from "../components/UplaodImageSuccessModal";
import { AppTexts } from '../utils/AppTexts';
import { Images, Icons } from '../assets';
const { width } = Dimensions.get('window');

interface ActionButtonProps {
    imageSource: any;
    label: string;
    onPress: () => void;
}
type ImageSourceType = 'camera' | 'gallery';

const ActionButton = ({ imageSource, label, onPress }: ActionButtonProps) => {
    return (
        <Pressable style={styles.actionButton} onPress={onPress}>
            <Image
                source={imageSource}
                style={styles.actionIconStyle}
                resizeMode="contain"
            />
            <Text style={styles.actionLabel}>{label}</Text>
        </Pressable>
    );
};

const getHeaderTitleStyle = (isActive: boolean) => ({
    ...styles.headerTitle,
    color: isActive ? '#333' : '#888',
});

const getImagePlaceholderContainer = (isPhotoSelected: boolean) => ({
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: (width * 0.6) / 2,
    borderWidth: isPhotoSelected ? 3 : 0,
    borderColor: '#4CAF50',
    marginTop: 20,
    overflow: 'hidden',
});

export default function FaceUploadScreen() {
    const [photo, setPhoto] = useState<string | null>(null);
    const [isPhotoSelected, setIsPhotoSelected] = useState(false); 
    const [isProcessing, setIsProcessing] = useState(false);

    const pickImage = useCallback((type: ImageSourceType) => {
        const options: any = { mediaType: "photo" };
        const method = type === "camera" ? ImagePicker.launchCamera : ImagePicker.launchImageLibrary;

        method(options, (res: any) => {
            if (res.assets && res.assets.length > 0) {
                const uri = res.assets[0].uri;
                setPhoto(uri);
                setIsPhotoSelected(true); 
            }
        });
    }, []);

    const handleUpload = useCallback(() => {
        if (photo) {
            setIsProcessing(true);
        }
    }, [photo]);

    const handleModalClose = () => {
        setIsProcessing(false);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerSubtitle}>{AppTexts.faceUploadSubtitle}</Text>
                <Text style={getHeaderTitleStyle(isPhotoSelected)}>
                    {AppTexts.faceUploadTitle}
                </Text>
                <View style={styles.headerLine} />
            </View>

            <View style={styles.content}>
                <View style={getImagePlaceholderContainer(isPhotoSelected)}>
                    <Image
                        source={photo ? { uri: photo } : Images.iamgesss}
                        style={styles.imageContentStyle}
                        resizeMode='contain' 
                    />
                </View>
            </View>

            <View style={styles.buttonRow}>
                {!isPhotoSelected && (
                    <>
                        <ActionButton
                            imageSource={Icons.photos}
                            label="From Gallery"
                            onPress={() => pickImage("gallery")}
                        />
                        <ActionButton
                            imageSource={Icons.camera}
                            label="Take a Selfie"
                            onPress={() => pickImage("camera")}
                        />
                    </>
                )}

                {isPhotoSelected && !isProcessing && (
                    <Pressable
                        style={styles.uploadButton}
                        onPress={handleUpload}
                    >
                        <Text style={styles.uploadButtonText}>UPLOAD</Text>
                    </Pressable>
                )}
            </View>
            
            <UplaodImageSuccessModal 
                isVisible={isProcessing} 
                onClose={handleModalClose} 
            />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        paddingTop: 10,
        paddingBottom: 20,
    },
    headerSubtitle: {
        fontSize: 12,
        color: '#888',
        fontWeight: '500',
        marginBottom: 5,
        paddingHorizontal: 20,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '500',
        marginBottom: 10,
        paddingHorizontal: 20,
    },
    headerLine: {
        height: 1,
        backgroundColor: '#eee',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContentStyle: {
        width: '100%',
        height: '100%',
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 30,
        borderColor: '#eee',
    },
    actionButton: {
        alignItems: 'center',
        padding: 10,
    },
    actionIconStyle: {
        width: 30,
        height: 30,
        marginBottom: 5,
    },
    actionLabel: {
        fontSize: 14,
        marginTop: 5,
        color: '#333',
        fontWeight: '500',
    },
    uploadButton: {
        width: "90%",
        backgroundColor: "#000",
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },
    uploadButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFF'
    }
});
