import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Target, Users, TrendingUp, Lightbulb, CheckCircle2, Award } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background -z-10" />
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
              Transformez votre entreprise avec un accompagnement stratégique d'excellence
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground text-pretty mb-8 leading-relaxed">
              Metanoia Conseil accompagne les dirigeants et leurs équipes dans la définition et la mise en œuvre de
              stratégies de transformation durable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">
                  Demander un devis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/offres">Découvrir nos offres</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 lg:py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">15+</div>
              <div className="text-sm lg:text-base text-primary-foreground/80">Années d'expérience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">200+</div>
              <div className="text-sm lg:text-base text-primary-foreground/80">Projets réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">95%</div>
              <div className="text-sm lg:text-base text-primary-foreground/80">Clients satisfaits</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">
              Notre expertise au service de votre réussite
            </h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Nous intervenons sur l'ensemble des enjeux stratégiques et opérationnels de votre entreprise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <Card className="border-border hover:border-accent transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Stratégie</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Définition de votre vision stratégique et élaboration de plans d'action concrets.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-accent transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Performance</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Optimisation de vos processus et amélioration de votre efficacité opérationnelle.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-accent transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Innovation</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Accompagnement dans votre transformation digitale et innovation managériale.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-accent transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Changement</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Conduite du changement et développement des compétences de vos équipes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">
                Une approche sur-mesure et collaborative
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Chez Metanoia Conseil, nous croyons que chaque entreprise est unique. Notre méthodologie s'adapte à vos
                enjeux spécifiques pour garantir des résultats concrets et durables.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Diagnostic approfondi</h4>
                    <p className="text-sm text-muted-foreground">
                      Analyse complète de votre situation et identification des leviers de performance
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Co-construction des solutions</h4>
                    <p className="text-sm text-muted-foreground">
                      Travail collaboratif avec vos équipes pour garantir l'appropriation
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Accompagnement opérationnel</h4>
                    <p className="text-sm text-muted-foreground">
                      Mise en œuvre concrète et suivi des résultats sur le terrain
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
              <img
                src="/professional-business-meeting-collaboration.jpg"
                alt="Équipe en réunion stratégique"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">Pourquoi choisir Metanoia Conseil ?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expertise reconnue</h3>
              <p className="text-muted-foreground leading-relaxed">
                Une équipe de consultants seniors avec une expérience éprouvée dans tous les secteurs d'activité.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Résultats mesurables</h3>
              <p className="text-muted-foreground leading-relaxed">
                Des objectifs clairs et des indicateurs de performance pour suivre l'impact de nos interventions.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Proximité client</h3>
              <p className="text-muted-foreground leading-relaxed">
                Un accompagnement personnalisé et une disponibilité totale tout au long de votre projet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">Prêt à transformer votre entreprise ?</h2>
            <p className="text-lg text-primary-foreground/80 mb-8 text-pretty leading-relaxed">
              Discutons de vos enjeux et construisons ensemble la stratégie qui fera la différence.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-background text-foreground hover:bg-background/90"
            >
              <Link href="/contact">
                Demander un devis gratuit
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
