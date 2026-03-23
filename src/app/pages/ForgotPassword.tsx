import { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import imgLogoTestIa01C1 from "figma:asset/f517dcf09da291d456e4bf628d8c489c275594e6.png";
import { Mail, Send } from "lucide-react";

type ForgotPasswordFormData = {
  email: string;
};

export default function ForgotPassword() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = useForm<ForgotPasswordFormData>();

  const email = watch("email");

  const onSubmit = async (data: ForgotPasswordFormData) => {
    console.log(data);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    toast.success("Un email de réinitialisation a été envoyé", {
      duration: 5000,
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#fafbfc] flex items-center justify-center p-4">
        <div className="w-full max-w-[430px]">
          <Card className="p-10 text-center space-y-6 border border-[rgba(0,0,0,0.06)] shadow-sm">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-[#009FB7] rounded-2xl flex items-center justify-center">
                <Send className="w-9 h-9 text-white" strokeWidth={2} />
              </div>
            </div>
            
            <div className="space-y-3">
              <h2 className="font-['Inter:Bold',sans-serif] font-bold text-2xl text-[#0a0a0a]">
                Email envoyé
              </h2>
              
              <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#717182] leading-relaxed">
                Un lien de réinitialisation a été envoyé à
              </p>
              
              <div className="bg-[#f5f5f5] rounded-lg p-3">
                <p className="font-['Inter:Medium',sans-serif] text-[15px] text-[#0a0a0a] break-all">
                  {email}
                </p>
              </div>
              
              <p className="font-['Inter:Regular',sans-serif] text-sm text-[#717182] pt-2">
                Vérifiez votre boîte de réception et suivez les instructions.
              </p>
            </div>
            
            <div className="space-y-3 pt-2">
              <Link to="/signup" className="block">
                <Button className="w-full bg-[#009FB7] hover:bg-[#008ca3] text-white font-['Inter:Medium',sans-serif] h-12 rounded-xl">
                  Retour à la connexion
                </Button>
              </Link>
              
              <button
                onClick={() => setIsSubmitted(false)}
                className="w-full font-['Inter:Medium',sans-serif] text-sm text-[#717182] hover:text-[#009FB7] py-2 transition-colors"
              >
                Renvoyer l'email
              </button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafbfc] flex items-center justify-center">
      <div className="w-full max-w-[430px] min-h-screen flex flex-col">
        {/* Logo et retour */}
        <div className="text-center pt-8 pb-6 px-6">
          <Link 
            to="/signup"
            className="inline-flex items-center gap-1 text-[#717182] hover:text-[#009FB7] mb-6 transition-colors font-['Inter:Medium',sans-serif] text-sm"
          >
            ← Retour
          </Link>
          
          <div className="mt-4">
            <img src={imgLogoTestIa01C1} alt="ENSTOCK" className="h-14 mx-auto mb-3 object-contain" />
            <p className="font-['Inter:Regular',sans-serif] text-sm text-[#717182]">
              Récupération de mot de passe
            </p>
          </div>
        </div>

        {/* Formulaire Card */}
        <div className="flex-1 px-4 pb-8">
          <Card className="p-6 border border-[rgba(0,0,0,0.06)] shadow-sm">
            <div className="mb-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f5f5f5] rounded-2xl mb-4">
                <Mail className="w-7 h-7 text-[#009FB7]" strokeWidth={2} />
              </div>
              
              <h1 className="font-['Inter:Bold',sans-serif] font-bold text-2xl text-[#0a0a0a] mb-2">
                Mot de passe oublié ?
              </h1>
              <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#717182] leading-relaxed">
                Entrez votre email pour recevoir un lien de réinitialisation
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="font-['Inter:Medium',sans-serif] text-sm text-[#0a0a0a]">
                  Adresse email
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

              {/* Bouton d'envoi */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#009FB7] hover:bg-[#008ca3] text-white font-['Inter:Medium',sans-serif] h-11 rounded-lg disabled:opacity-50"
              >
                {isSubmitting ? "Envoi..." : "Envoyer le lien"}
              </Button>

              {/* Lien retour */}
              <div className="text-center pt-2">
                <p className="font-['Inter:Regular',sans-serif] text-sm text-[#717182]">
                  Mot de passe retrouvé ?{" "}
                  <Link 
                    to="/signup"
                    className="font-['Inter:Medium',sans-serif] text-[#009FB7] hover:underline"
                  >
                    Se connecter
                  </Link>
                </p>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}