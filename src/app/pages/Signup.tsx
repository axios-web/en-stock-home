import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import imgLogoTestIa01C1 from "figma:asset/f517dcf09da291d456e4bf628d8c489c275594e6.png";
import { Store, Mail, Lock, CheckCircle2, Eye, EyeOff } from "lucide-react";

type SignupFormData = {
  commercantName: string;
  email: string;
  password: string;
};

export default function Signup() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupFormData>();

  const onSubmit = async (data: SignupFormData) => {
    console.log(data);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    toast.success("Votre profil est en cours de validation par l'équipe Enstock", {
      duration: 3000,
    });
    
    // Redirection vers le dashboard après 2 secondes
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#fafbfc] flex items-center justify-center p-4">
        <div className="w-full max-w-[430px]">
          <Card className="p-10 text-center space-y-6 border border-[rgba(0,0,0,0.06)] shadow-sm">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-[#A8E10C] rounded-2xl flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-white" strokeWidth={2.5} />
              </div>
            </div>
            
            <div className="space-y-3">
              <h2 className="font-['Inter:Bold',sans-serif] font-bold text-2xl text-[#0a0a0a]">
                Inscription réussie !
              </h2>
              
              <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#717182] leading-relaxed">
                Votre profil est en cours de validation par l'équipe Enstock. Nous vous contacterons dans les 24-48h.
              </p>
            </div>
            
            <Link to="/" className="block pt-2">
              <Button className="w-full bg-[#009FB7] hover:bg-[#008ca3] text-white font-['Inter:Medium',sans-serif] h-12 rounded-xl">
                Retour à l'accueil
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafbfc] flex items-center justify-center">
      <div className="w-full max-w-[430px] min-h-screen flex flex-col">
        {/* Logo */}
        <div className="text-center pt-12 pb-6 px-6">
          <img src={imgLogoTestIa01C1} alt="ENSTOCK" className="h-14 mx-auto mb-3 object-contain" />
          <p className="font-['Inter:Regular',sans-serif] text-sm text-[#717182]">
            Plateforme B2B Click & Collect · La Réunion
          </p>
        </div>

        {/* Formulaire Card */}
        <div className="flex-1 px-4 pb-8">
          <Card className="p-6 border border-[rgba(0,0,0,0.06)] shadow-sm">
            <div className="mb-6">
              <h1 className="font-['Inter:Bold',sans-serif] font-bold text-2xl text-[#0a0a0a] mb-2">
                Créer un compte
              </h1>
              <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#717182]">
                Inscrivez votre commerce sur ENSTOCK
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Nom du commerçant */}
              <div className="space-y-2">
                <Label htmlFor="commercantName" className="font-['Inter:Medium',sans-serif] text-sm text-[#0a0a0a]">
                  Nom du commerce
                </Label>
                <div className="relative">
                  <Store className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#9ca3af]" strokeWidth={2} />
                  <Input
                    id="commercantName"
                    type="text"
                    placeholder="Boulangerie Louise"
                    className="pl-11 h-11 rounded-lg border border-[rgba(0,0,0,0.1)] font-['Inter:Regular',sans-serif] text-[15px] focus-visible:ring-1 focus-visible:ring-[#009FB7] focus-visible:border-[#009FB7]"
                    {...register("commercantName", { required: "Le nom du commerce est requis" })}
                  />
                </div>
                {errors.commercantName && (
                  <p className="text-[#ef4444] text-xs font-['Inter:Medium',sans-serif]">
                    {errors.commercantName.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="font-['Inter:Medium',sans-serif] text-sm text-[#0a0a0a]">
                  Email professionnel
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#9ca3af]" strokeWidth={2} />
                  <Input
                    id="email"
                    type="email"
                    placeholder="contact@commerce.re"
                    className="pl-11 h-11 rounded-lg border border-[rgba(0,0,0,0.1)] font-['Inter:Regular',sans-serif] text-[15px] focus-visible:ring-1 focus-visible:ring-[#009FB7] focus-visible:border-[#009FB7]"
                    {...register("email", { 
                      required: "L'email est requis",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Email invalide"
                      }
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="text-[#ef4444] text-xs font-['Inter:Medium',sans-serif]">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Mot de passe */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="font-['Inter:Medium',sans-serif] text-sm text-[#0a0a0a]">
                    Mot de passe
                  </Label>
                  <Link 
                    to="/forgot-password"
                    className="font-['Inter:Medium',sans-serif] text-xs text-[#717182] hover:text-[#009FB7] transition-colors"
                  >
                    Oublié ?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#9ca3af]" strokeWidth={2} />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pl-11 pr-11 h-11 rounded-lg border border-[rgba(0,0,0,0.1)] font-['Inter:Regular',sans-serif] text-[15px] focus-visible:ring-1 focus-visible:ring-[#009FB7] focus-visible:border-[#009FB7]"
                    {...register("password", { 
                      required: "Le mot de passe est requis",
                      minLength: {
                        value: 6,
                        message: "Minimum 6 caractères"
                      }
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9ca3af] hover:text-[#009FB7] transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-[18px] h-[18px]" strokeWidth={2} />
                    ) : (
                      <Eye className="w-[18px] h-[18px]" strokeWidth={2} />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-[#ef4444] text-xs font-['Inter:Medium',sans-serif]">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Bouton d'envoi */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#009FB7] hover:bg-[#008ca3] text-white font-['Inter:Medium',sans-serif] h-11 rounded-lg mt-6 disabled:opacity-50"
              >
                {isSubmitting ? "Création..." : "Créer mon compte"}
              </Button>

              {/* Lien retour */}
              <div className="text-center pt-4">
                <Link 
                  to="/"
                  className="font-['Inter:Medium',sans-serif] text-sm text-[#717182] hover:text-[#009FB7] transition-colors inline-flex items-center gap-1"
                >
                  ← Retour à l'accueil
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}