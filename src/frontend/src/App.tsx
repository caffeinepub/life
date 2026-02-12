import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import LifeGame from './pages/LifeGame';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Loader2 } from 'lucide-react';
import LoginButton from './components/LoginButton';
import UserProfileSetup from './components/UserProfileSetup';

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;

  // Show loading state during initialization
  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/life-background.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        <Card className="w-full max-w-md mx-4 shadow-warm relative z-10">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <img 
                src="/assets/generated/life-logo.dim_512x512.png" 
                alt="Life" 
                className="h-24 w-auto"
              />
            </div>
            <CardTitle className="text-3xl storybook-title">Welcome to Life</CardTitle>
            <CardDescription className="text-base">
              Experience a journey through life's stages, making decisions that shape your story.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pb-8">
            <LoginButton />
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show profile setup if user needs to create their profile
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;
  
  if (showProfileSetup) {
    return <UserProfileSetup />;
  }

  // Show main game
  return <LifeGame />;
}
