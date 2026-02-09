import { useState } from "react";
import { Send, GraduationCap } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { HeroBanner } from "@/components/HeroBanner";
import { useToast } from "@/hooks/use-toast";

const AlumniPage = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    linkedin: "",
    graduationYear: "",
    degreeMajor: "",
    phone: "",
    yearsActive: "",
    currentOccupation: "",
    openToMentoring: "",
    interestedInEvents: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Registration Submitted!",
      description: "Thank you for connecting with us. We'll be in touch soon.",
    });

    setFormData({
      name: "",
      email: "",
      linkedin: "",
      graduationYear: "",
      degreeMajor: "",
      phone: "",
      yearsActive: "",
      currentOccupation: "",
      openToMentoring: "",
      interestedInEvents: "",
    });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <HeroBanner
        badge="Join Our Network"
        title="Alumni Connect"
        highlightedWord="Alumni"
        subtitle="Stay connected with the Enactus Miranda House community. Share your journey and inspire the next generation of changemakers."
      >
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center">
          <GraduationCap className="w-9 h-9 text-primary" />
        </div>
      </HeroBanner>

      {/* Registration Form */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="section-container">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card p-8 lg:p-10 rounded-xl border border-border">
              <h2 className="font-display text-2xl text-foreground mb-2 text-center">
                Alumni Registration
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Fill out the form below to join our alumni network
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input w-full"
                    placeholder="Your full name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input w-full"
                    placeholder="your.email@example.com"
                  />
                </div>

                {/* LinkedIn */}
                <div>
                  <label htmlFor="linkedin" className="block text-sm font-medium text-foreground mb-2">
                    LinkedIn Profile Link *
                  </label>
                  <input
                    type="url"
                    id="linkedin"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    required
                    className="form-input w-full"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Year of Graduation */}
                  <div>
                    <label htmlFor="graduationYear" className="block text-sm font-medium text-foreground mb-2">
                      Year of Graduation *
                    </label>
                    <input
                      type="text"
                      id="graduationYear"
                      name="graduationYear"
                      value={formData.graduationYear}
                      onChange={handleChange}
                      required
                      className="form-input w-full"
                      placeholder="e.g., 2020"
                    />
                  </div>

                  {/* Degree and Major */}
                  <div>
                    <label htmlFor="degreeMajor" className="block text-sm font-medium text-foreground mb-2">
                      Degree and Major *
                    </label>
                    <input
                      type="text"
                      id="degreeMajor"
                      name="degreeMajor"
                      value={formData.degreeMajor}
                      onChange={handleChange}
                      required
                      className="form-input w-full"
                      placeholder="e.g., B.A. Economics"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input w-full"
                    placeholder="+91 XXXXXXXXXX"
                  />
                </div>

                {/* Years Active in Enactus */}
                <div>
                  <label htmlFor="yearsActive" className="block text-sm font-medium text-foreground mb-2">
                    Years Active in Enactus *
                  </label>
                  <input
                    type="text"
                    id="yearsActive"
                    name="yearsActive"
                    value={formData.yearsActive}
                    onChange={handleChange}
                    required
                    className="form-input w-full"
                    placeholder="e.g., 2018-2020"
                  />
                </div>

                {/* Current Occupation */}
                <div>
                  <label htmlFor="currentOccupation" className="block text-sm font-medium text-foreground mb-2">
                    Current Occupation / Field of Work *
                  </label>
                  <input
                    type="text"
                    id="currentOccupation"
                    name="currentOccupation"
                    value={formData.currentOccupation}
                    onChange={handleChange}
                    required
                    className="form-input w-full"
                    placeholder="e.g., Sustainability Consultant at XYZ Corp"
                  />
                </div>

                {/* Mentoring */}
                <div>
                  <label htmlFor="openToMentoring" className="block text-sm font-medium text-foreground mb-2">
                    Are you open to mentoring current Enactus MH students? *
                  </label>
                  <select
                    id="openToMentoring"
                    name="openToMentoring"
                    value={formData.openToMentoring}
                    onChange={handleChange}
                    required
                    className="form-input w-full"
                  >
                    <option value="">Select an option</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                {/* Interested in Events */}
                <div>
                  <label htmlFor="interestedInEvents" className="block text-sm font-medium text-foreground mb-2">
                    Would you be interested in participating in alumni events or network opportunities? *
                  </label>
                  <select
                    id="interestedInEvents"
                    name="interestedInEvents"
                    value={formData.interestedInEvents}
                    onChange={handleChange}
                    required
                    className="form-input w-full"
                  >
                    <option value="">Select an option</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Registration
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AlumniPage;
