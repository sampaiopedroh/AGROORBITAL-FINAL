import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';
import AuthRoutes from './auth.routes';
import AppRoutes from './app.routes';
import Loading from '../components/Loading';

const Routes = () => {
  const { signed, loading } = useContext(AuthContext);

  if (loading) {
    return <Loading message="AUTENTICANDO COM O SATÉLITE..." />;
  }

  return (
    <NavigationContainer>
      {signed ? <AppRoutes /> : <AuthRoutes />}
    </NavigationContainer>
  );
};

export default Routes;