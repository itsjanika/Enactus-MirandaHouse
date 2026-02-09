import { Layout } from "@/components/layout/Layout";
import { ProjectCard } from "@/components/ProjectCard";
import { HeroBanner } from "@/components/HeroBanner";
import { currentProjects } from "@/data/content";

const CurrentProjectsPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <HeroBanner
        badge="Our Initiatives"
        title="Current Projects"
        highlightedWord="Current"
        subtitle="Discover our active initiatives that are transforming waste into wonder and creating sustainable impact across communities."
      />

      {/* Projects Grid */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="section-container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {currentProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-card border-t border-border">
        <div className="section-container text-center">
          <h2 className="font-display text-3xl text-foreground mb-4">
            Want to <span className="text-primary">Collaborate?</span>
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            We're always looking for partners who share our vision for a sustainable future.
          </p>
          <a href="mailto:enactus@mirandahouse.ac.in" className="btn-primary">
            Get in Touch
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default CurrentProjectsPage;
