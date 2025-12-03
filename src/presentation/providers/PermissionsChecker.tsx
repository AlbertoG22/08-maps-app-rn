import React, { PropsWithChildren, useEffect } from 'react';
import { AppState } from 'react-native';
import { usePermissionStore } from '../store/permissions/usePermissionStore';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParams } from '../navigation/StackNavigator';

export const PermissionsChecker = ({children}: PropsWithChildren) => {

  const { locationStatus, checkLocationPermission } = usePermissionStore();
  const navigation = useNavigation<NavigationProp<RootStackParams>>();

  useEffect( () => {
    if( locationStatus === 'granted' ) {
      navigation.reset({
        routes: [{ name: 'MapScreen' }],
      });
    } else if( locationStatus !== 'undetermined') {
      navigation.reset({
        routes: [{ name: 'PermissionsScreen' }],
      });
    }

  }, [locationStatus]);

  // revisar permisos de ubicación la primera vez que el componente se monta
  useEffect( () => {
    checkLocationPermission();
  });

  // identificar cuando la app está activa (la app está abierta), cuando sale y vuelve a entrar, se revisan los permisos)
  useEffect( () => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if( nextAppState === 'active' ) {
        checkLocationPermission();
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <>
      { children }
    </>
  );
};
