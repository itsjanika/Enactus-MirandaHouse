import { Trophy, Award, Star } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { HeroBanner } from "@/components/HeroBanner";
import { achievements } from "@/data/content";

// Achievement images
import achievement1 from "@/assets/achievements/achievement-1.jpg";
import achievement2 from "@/assets/achievements/achievement-2.jpg";

const achievementImages = [achievement1, achievement2];

const AchievementsPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <HeroBanner
        badge="Our Success"
        title="Accolades & Achievements"
        highlightedWord="Accolades"
        subtitle="Recognition of our commitment to innovation, sustainability, and social entrepreneurship."
      />

      {/* Achievements Grid */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="bg-card rounded-xl border border-border p-8 hover:border-primary transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                    {index % 3 === 0 ? (
                      <Trophy className="w-6 h-6 text-primary" />
                    ) : index % 3 === 1 ? (
                      <Award className="w-6 h-6 text-primary" />
                    ) : (
                      <Star className="w-6 h-6 text-primary" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                      {achievement.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-card border-t border-border">
        <div className="section-container">
          <h2 className="font-display text-3xl text-foreground text-center mb-12">
            <span className="text-primary">Moments</span> of Pride
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {achievementImages.map((image, i) => (
              <div key={i} className="rounded-xl overflow-hidden">
              <img 
                  src={image} 
                  alt={`Achievement photo ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain"
              />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AchievementsPage;
