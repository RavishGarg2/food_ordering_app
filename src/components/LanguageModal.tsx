import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';

interface Props {
  visible: boolean;
  selectedLang: 'en' | 'ar';
  onClose: () => void;
  onSelect: (lang: 'en' | 'ar') => void;
}

const LanguageModal = ({ visible, selectedLang, onClose, onSelect }: Props) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <Pressable testID="modal_backdrop" style={styles.backdrop} onPress={onClose} />

      {/* Modal Content */}
      <View style={styles.modalContainer}>
        <Text style={styles.title}>Select Language</Text>

        {['en', 'ar'].map((lang) => (
          <TouchableOpacity
            key={lang}
            testID={`${lang}_language_option`}
            style={[
              styles.option,
              selectedLang === lang && styles.activeOption,
            ]}
            onPress={() => onSelect(lang as 'en' | 'ar')}
          >
            <Text style={styles.optionText}>
              {lang === 'en' ? 'English' : 'العربية'}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity testID="close_modal_button" style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeText}>Close</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default LanguageModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  option: {
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
    alignItems: 'center',
  },
  activeOption: {
    borderColor: '#FF6600',
    backgroundColor: '#FFF1E6',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
  },
  closeBtn: {
    marginTop: 10,
    alignItems: 'center',
  },
  closeText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600',
  },
});
