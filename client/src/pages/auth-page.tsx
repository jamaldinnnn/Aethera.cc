import { useAuth } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { insertUserSchema } from "@shared/schema";
import { ConfettiEffect } from "@/components/animations/ConfettiEffect";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LucideStethoscope, LucideBrain, LucideBookOpen, LucideTrophy, LucideSchool } from "lucide-react";

// Login form schema
const loginSchema = z.object({
  username: z.string().min(3, "Le nom d'utilisateur doit contenir au moins 3 caractères"),
  password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères"),
});
type LoginFormValues = z.infer<typeof loginSchema>;

// Registration form schema
const registerSchema = insertUserSchema.extend({
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});
type RegisterFormValues = z.infer<typeof registerSchema>;

export default function AuthPage() {
  const { user, loginMutation, registerMutation } = useAuth();
  const [, navigate] = useLocation();
  const [showConfetti, setShowConfetti] = useState(false);
  const [activeTab, setActiveTab] = useState("login");
  
  // Redirect to home if already logged in
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);
  
  // Show confetti when registration is successful
  useEffect(() => {
    if (registerMutation.isSuccess) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [registerMutation.isSuccess]);
  
  // Login form
  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  
  // Registration form
  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      yearOfStudy: 3,
    },
  });
  
  // Form submission handlers
  const onLoginSubmit = (data: LoginFormValues) => {
    loginMutation.mutate(data);
  };
  
  const onRegisterSubmit = (data: RegisterFormValues) => {
    registerMutation.mutate(data);
  };
  
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 py-12 px-4 sm:px-6 lg:px-8">
      {showConfetti && <ConfettiEffect active={true} />}
      <div className="max-w-7xl w-full flex flex-col lg:flex-row">
        {/* Left Column: Auth Forms */}
        <div className="w-full lg:w-1/2 lg:pr-8">
          <div className="mb-6 flex justify-center lg:justify-start">
            <div className="flex items-center">
              <img src="/images/aethera.svg" alt="Aethera Logo" className="h-10 w-10" />
              <span className="ml-2 font-heading font-bold text-primary text-xl">Aethera<span className="text-accent">.</span></span>
            </div>
          </div>
          
          <Tabs 
            defaultValue="login" 
            value={activeTab}
            onValueChange={setActiveTab}
            className="max-w-md mx-auto lg:mx-0"
          >
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="login" className="transition-all">Connexion</TabsTrigger>
              <TabsTrigger value="register" className="transition-all">Inscription</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <Card>
                <CardHeader>
                  <CardTitle>Connexion</CardTitle>
                  <CardDescription>
                    Connectez-vous pour accéder à votre compte Aethera
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...loginForm}>
                    <form id="login-form" onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
                      <FormField
                        control={loginForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nom d'utilisateur</FormLabel>
                            <FormControl>
                              <Input placeholder="votre_nom" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={loginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mot de passe</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="••••••••" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </form>
                  </Form>
                </CardContent>
                <CardFooter>
                  <Button 
                    type="submit" 
                    form="login-form" 
                    className="w-full bg-primary hover:bg-primary-dark"
                    disabled={loginMutation.isPending}
                  >
                    {loginMutation.isPending ? "Connexion en cours..." : "Se connecter"}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="register">
              <Card>
                <CardHeader>
                  <CardTitle>Créer un compte</CardTitle>
                  <CardDescription>
                    Rejoignez la communauté Aethera pour accéder à tous les contenus
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...registerForm}>
                    <form id="register-form" onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={registerForm.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Prénom</FormLabel>
                              <FormControl>
                                <Input placeholder="Prénom" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={registerForm.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Nom</FormLabel>
                              <FormControl>
                                <Input placeholder="Nom" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={registerForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="votre.email@exemple.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={registerForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nom d'utilisateur</FormLabel>
                            <FormControl>
                              <Input placeholder="votre_nom" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={registerForm.control}
                        name="yearOfStudy"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Année d'étude</FormLabel>
                            <Select 
                              onValueChange={(value) => field.onChange(parseInt(value))}
                              defaultValue={field.value.toString()}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Sélectionnez votre année d'étude" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="3">3ème année</SelectItem>
                                <SelectItem value="4">4ème année</SelectItem>
                                <SelectItem value="5">5ème année</SelectItem>
                                <SelectItem value="6">6ème année</SelectItem>
                                <SelectItem value="7">7ème année</SelectItem>
                                <SelectItem value="8">Médecin</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={registerForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mot de passe</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="••••••••" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={registerForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Confirmer le mot de passe</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="••••••••" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </form>
                  </Form>
                </CardContent>
                <CardFooter>
                  <Button 
                    type="submit" 
                    form="register-form" 
                    className="w-full bg-primary hover:bg-primary-dark"
                    disabled={registerMutation.isPending}
                  >
                    {registerMutation.isPending ? "Inscription en cours..." : "S'inscrire"}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        
        {/* Right Column: Hero Section */}
        <div className="hidden lg:block lg:w-1/2 lg:pl-8 mt-8 lg:mt-0">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-heading font-bold text-primary mb-4">Bienvenue sur Aethera</h2>
            
            <p className="text-neutral-700 mb-6">
              La plateforme d'apprentissage interactive conçue pour les étudiants en médecine de Marrakech, 
              spécifiquement dédiée à l'étude approfondie de l'asthme.
            </p>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start group">
                <div className="flex-shrink-0 h-8 w-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center group-hover:animate-pulse-glow relative">
                  <LucideBookOpen className="h-4 w-4 text-primary" />
                  <div className="absolute inset-0 rounded-full bg-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                </div>
                <div className="ml-4">
                  <h3 className="text-base font-medium text-neutral-900 group-hover:text-primary transition-colors">Modules progressifs</h3>
                  <p className="mt-1 text-sm text-neutral-600">5 modules d'apprentissage couvrant tous les aspects de l'asthme</p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="flex-shrink-0 h-8 w-8 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center group-hover:animate-pulse-glow relative">
                  <LucideBrain className="h-4 w-4 text-secondary" />
                  <div className="absolute inset-0 rounded-full bg-secondary opacity-0 group-hover:opacity-10 transition-opacity" />
                </div>
                <div className="ml-4">
                  <h3 className="text-base font-medium text-neutral-900 group-hover:text-secondary transition-colors">Cas cliniques interactifs</h3>
                  <p className="mt-1 text-sm text-neutral-600">Développez votre raisonnement médical avec des scénarios réalistes</p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="flex-shrink-0 h-8 w-8 bg-accent bg-opacity-10 rounded-full flex items-center justify-center group-hover:animate-pulse-glow relative">
                  <LucideTrophy className="h-4 w-4 text-accent" />
                  <div className="absolute inset-0 rounded-full bg-accent opacity-0 group-hover:opacity-10 transition-opacity" />
                </div>
                <div className="ml-4">
                  <h3 className="text-base font-medium text-neutral-900 group-hover:text-accent transition-colors">Badges et récompenses</h3>
                  <p className="mt-1 text-sm text-neutral-600">Gagnez des badges et montez en niveau en maîtrisant vos connaissances</p>
                </div>
              </div>
            </div>
            
            <Separator className="my-6" />
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-700">En partenariat avec</p>
                <p className="text-xs text-neutral-500">Faculté de Médecine de Marrakech</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary bg-opacity-10 flex items-center justify-center animate-pulse-glow overflow-hidden">
                <img src="/images/logofmpm.png" alt="FMPM Logo" className="h-8 w-8 object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
