export const loginApi = async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
  
    if (email === 'test@example.com' && password === 'password') {
      return {
        user: {
          id: '1',
          name: 'Test User',
          email: 'test@example.com',
        },
      };
    } else {
      throw new Error('Invalid credentials');
    }
  };