import { colors, paddings } from '@/theme';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText } from '../../atoms';

interface TabSelectorProps {
  tabs: string[];
  initialTab?: string;
  onSelect?: (tab: string) => void;
}

export const TabSelector: React.FC<TabSelectorProps> = ({
  tabs,
  initialTab,
  onSelect,
}) => {
  const [selectedTab, setSelectedTab] = useState<string>(initialTab || tabs[0]);

  const handlePress = (tab: string) => {
    setSelectedTab(tab);
    onSelect?.(tab);
  };

  return (
    <View style={styles.container}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab}
          style={[styles.tab, selectedTab === tab && styles.activeTab]}
          onPress={() => handlePress(tab)}
        >
          <CustomText
            fontType={selectedTab === tab ? 'PoppinsMedium' : 'PoppinsRegular'}
            style={[styles.text, selectedTab === tab && styles.activeText]}
          >
            {tab}
          </CustomText>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.gray[200],
    overflow: 'hidden',
  },
  tab: {
    flex: 1,
    paddingVertical: paddings.sm,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  text: {
    color: colors.gray[900],
  },
  activeText: {
    color: colors.white,
  },
});
