"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("Merci pour votre message ! Nous vous recontacterons dans les plus brefs délais.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-balance mb-6">Parlons de votre projet</h1>
            <p className="text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed">
              Vous avez un projet de transformation ? Une question sur nos services ? Notre équipe est à votre écoute
              pour échanger sur vos enjeux.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-20 lg:pb-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a
                        href="mailto:contact@metanoia-conseil.fr"
                        className="text-sm text-muted-foreground hover:text-accent transition-colors"
                      >
                        contact@metanoia-conseil.fr
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Téléphone</h3>
                      <a
                        href="tel:+33123456789"
                        className="text-sm text-muted-foreground hover:text-accent transition-colors"
                      >
                        +33 1 23 45 67 89
                      </a>
                      <p className="text-xs text-muted-foreground mt-1">Du lundi au vendredi, 9h-18h</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Adresse</h3>
                      <p className="text-sm text-muted-foreground">
                        75008 Paris
                        <br />
                        France
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">Temps de réponse</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Nous nous engageons à vous répondre sous 24 heures ouvrées. Pour les demandes urgentes, n'hésitez pas
                  à nous appeler directement.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-border">
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">Prénom *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          placeholder="Votre prénom"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Nom *</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          placeholder="Votre nom"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="votre.email@exemple.fr"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Téléphone</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+33 6 12 34 56 78"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Entreprise *</Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        placeholder="Nom de votre entreprise"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Décrivez-nous votre projet ou vos besoins..."
                        rows={6}
                        className="resize-none"
                      />
                    </div>

                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <p className="leading-relaxed">
                        En soumettant ce formulaire, vous acceptez que Metanoia Conseil collecte et traite vos données
                        personnelles pour répondre à votre demande. Vos données sont traitées conformément à notre
                        politique de confidentialité.
                      </p>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Envoyer le message
                      <Send className="ml-2 h-5 w-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center text-balance">Questions fréquentes</h2>
            <div className="space-y-6">
              <Card className="border-border">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Comment se déroule un premier rendez-vous ?</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Le premier échange est gratuit et sans engagement. Il nous permet de comprendre vos enjeux, de vous
                    présenter notre approche et d'évaluer ensemble la pertinence d'une collaboration.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Quels sont vos tarifs ?</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Nos tarifs sont adaptés à chaque projet en fonction de sa complexité, de sa durée et des ressources
                    mobilisées. Nous vous proposons systématiquement un devis détaillé après notre premier échange.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Intervenez-vous partout en France ?</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Oui, nous intervenons sur l'ensemble du territoire français et à l'international si nécessaire. Nous
                    adaptons nos modalités d'intervention (présentiel, distanciel, hybride) selon vos besoins.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Quelle est la durée moyenne d'une mission ?</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    La durée varie selon la nature du projet : de quelques semaines pour un diagnostic stratégique à
                    plusieurs mois pour un accompagnement de transformation complet. Nous définissons ensemble un
                    calendrier adapté à vos contraintes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
