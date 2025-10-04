import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Target, TrendingUp, Lightbulb, Users, CheckCircle2, ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nos offres - Metanoia Conseil",
  description:
    "Découvrez nos offres de conseil en stratégie, performance, transformation digitale et accompagnement du changement.",
}

export default function OffersPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
              Des solutions adaptées à vos enjeux
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed">
              Nous proposons une gamme complète de services pour accompagner votre entreprise à chaque étape de sa
              transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Offers Section */}
      <section className="py-20 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Offer 1 */}
            <Card className="border-border hover:border-accent transition-all">
              <CardHeader>
                <div className="h-14 w-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Target className="h-7 w-7 text-accent" />
                </div>
                <CardTitle className="text-2xl lg:text-3xl">Stratégie d'entreprise</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Définissez une vision claire et des orientations stratégiques alignées avec vos ambitions de
                  croissance et votre environnement concurrentiel.
                </p>
                <h4 className="font-semibold mb-3">Nos interventions :</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      Diagnostic stratégique et analyse concurrentielle
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Élaboration de plans stratégiques à 3-5 ans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Définition de modèles économiques innovants</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      Accompagnement des opérations de croissance externe
                    </span>
                  </li>
                </ul>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/contact">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Offer 2 */}
            <Card className="border-border hover:border-accent transition-all">
              <CardHeader>
                <div className="h-14 w-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-7 w-7 text-accent" />
                </div>
                <CardTitle className="text-2xl lg:text-3xl">Performance opérationnelle</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Optimisez vos processus, réduisez vos coûts et améliorez votre efficacité pour gagner en compétitivité
                  et en rentabilité.
                </p>
                <h4 className="font-semibold mb-3">Nos interventions :</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      Optimisation des processus et de la supply chain
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Programmes de réduction des coûts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      Amélioration de la qualité et de la productivité
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Mise en place de tableaux de bord de pilotage</span>
                  </li>
                </ul>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/contact">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Offer 3 */}
            <Card className="border-border hover:border-accent transition-all">
              <CardHeader>
                <div className="h-14 w-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Lightbulb className="h-7 w-7 text-accent" />
                </div>
                <CardTitle className="text-2xl lg:text-3xl">Transformation digitale</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Accélérez votre transformation numérique pour saisir les opportunités du digital et réinventer votre
                  modèle d'affaires.
                </p>
                <h4 className="font-semibold mb-3">Nos interventions :</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Élaboration de stratégies digitales</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Digitalisation des parcours clients</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Mise en œuvre de solutions data et IA</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      Accompagnement des projets de transformation IT
                    </span>
                  </li>
                </ul>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/contact">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Offer 4 */}
            <Card className="border-border hover:border-accent transition-all">
              <CardHeader>
                <div className="h-14 w-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Users className="h-7 w-7 text-accent" />
                </div>
                <CardTitle className="text-2xl lg:text-3xl">Accompagnement du changement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Mobilisez vos équipes et développez leurs compétences pour réussir vos transformations et ancrer
                  durablement les changements.
                </p>
                <h4 className="font-semibold mb-3">Nos interventions :</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Conduite du changement et communication</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Formation et développement des compétences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Coaching des dirigeants et managers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Transformation culturelle et managériale</span>
                  </li>
                </ul>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/contact">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">Notre méthodologie</h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Une approche structurée en 4 étapes pour garantir le succès de vos projets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Diagnostic</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Analyse approfondie de votre situation et identification des enjeux prioritaires
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Conception</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Co-construction des solutions avec vos équipes et définition de la feuille de route
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Déploiement</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Mise en œuvre opérationnelle et accompagnement terrain de vos équipes
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold mb-3">Ancrage</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Suivi des résultats et pérennisation des changements dans la durée
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">Discutons de votre projet</h2>
            <p className="text-lg text-primary-foreground/80 mb-8 text-pretty leading-relaxed">
              Chaque entreprise est unique. Contactez-nous pour une solution sur-mesure adaptée à vos besoins
              spécifiques.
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
