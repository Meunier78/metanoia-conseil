import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Target, Heart, Lightbulb, Users, Award, TrendingUp } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "À propos - Metanoia Conseil",
  description:
    "Découvrez Metanoia Conseil, cabinet de conseil en management dédié à la transformation et au développement stratégique des entreprises.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
              Un partenaire de confiance pour votre transformation
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed">
              Depuis plus de 15 ans, Metanoia Conseil accompagne les entreprises dans leurs défis stratégiques et
              opérationnels avec une approche humaine et pragmatique.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden order-2 lg:order-1">
              <img
                src="/modern-office-team.png"
                alt="Notre équipe au travail"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">Notre mission</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Metanoia, du grec ancien signifiant "transformation profonde", reflète notre engagement : accompagner
                les entreprises dans leur évolution stratégique et culturelle.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Nous croyons que la réussite d'une transformation repose sur trois piliers : une vision claire, des
                équipes engagées et une exécution rigoureuse. Notre rôle est de vous aider à aligner ces trois
                dimensions.
              </p>
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">Parlons de votre projet</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">Nos valeurs</h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Des principes qui guident chacune de nos interventions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Excellence</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nous visons l'excellence dans chaque mission, avec des livrables de haute qualité et des résultats
                  mesurables.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Engagement</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nous nous impliquons pleinement dans vos projets, comme si c'était les nôtres, avec passion et
                  détermination.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Innovation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nous cultivons la créativité et l'innovation pour apporter des solutions originales et adaptées.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Collaboration</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nous travaillons main dans la main avec vos équipes pour co-construire des solutions durables.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Intégrité</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nous agissons avec transparence, honnêteté et respect dans toutes nos relations professionnelles.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Pragmatisme</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nous privilégions les solutions concrètes et opérationnelles, ancrées dans la réalité du terrain.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">Notre expertise</h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Une équipe pluridisciplinaire au service de vos ambitions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold mb-4">Consultants seniors</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nos consultants cumulent en moyenne 15 ans d'expérience en conseil stratégique et opérationnel, acquise
                auprès de grands groupes et d'ETI.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Ils maîtrisent les enjeux sectoriels et apportent une vision transverse enrichie par leurs parcours
                variés.
              </p>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold mb-4">Secteurs d'intervention</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Industrie et manufacturing
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Services et conseil
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Distribution et retail
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Technologies et digital
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Santé et pharmaceutique
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Finance et assurance
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">Envie d'en savoir plus ?</h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Rencontrons-nous pour échanger sur vos enjeux et découvrir comment nous pouvons vous accompagner.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/contact">Prendre contact</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
