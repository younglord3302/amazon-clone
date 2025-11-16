import { createContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'USER_LOGIN':
      return { ...state, userInfo: action.payload };
    case 'USER_LOGOUT':
      return { ...state, userInfo: null };
    case 'USER_REGISTER':
      return { ...state, userInfo: action.payload };
    default:
      return state;
  }
};

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    userInfo: localStorage.getItem('userInfo')
      ? JSON.parse(localStorage.getItem('userInfo'))
      : null,
  });

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      dispatch({ type: 'USER_LOGIN', payload: JSON.parse(userInfo) });
    }
  }, []);

  const login = (userInfo) => {
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    dispatch({ type: 'USER_LOGIN', payload: userInfo });
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    dispatch({ type: 'USER_LOGOUT' });
  };

  const register = (userInfo) => {
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    dispatch({ type: 'USER_REGISTER', payload: userInfo });
  };

  return (
    <AuthContext.Provider
      value={{
        userInfo: state.userInfo,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
