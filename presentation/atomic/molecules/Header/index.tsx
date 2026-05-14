import { useAuth } from '@/data';
import { colors } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { FC } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CustomText } from '../../atoms';
import { styles } from './styles';

type HeaderProps = {
  title: string;
};

export const Header: FC<HeaderProps> = ({ title }: HeaderProps) => {
  const pathname = usePathname();
  const { canGoBack, back } = useRouter();

  const { signOut } = useAuth();

  return (
    <View style={styles.header}>
      {canGoBack() ? (
        <TouchableOpacity style={styles.iconContainer} onPress={back}>
          <MaterialIcons name="arrow-back-ios" size={24} color={colors.white} />
        </TouchableOpacity>
      ) : (
        <View style={styles.emptyContainer} />
      )}
      <CustomText style={styles.title}>{title}</CustomText>
      <View style={styles.emptyContainer}>
        {pathname === '/posts' && (
          <TouchableOpacity onPress={signOut}>
            <MaterialIcons name="exit-to-app" size={24} color={colors.white} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
