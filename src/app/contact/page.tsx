import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactActions } from "@/components/contact/ContactActions";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${PERSONAL_INFO.name} via email, GitHub, or LinkedIn.`,
  openGraph: {
    title: `Contact | ${PERSONAL_INFO.name}`,
    description:
      "Direct email, copy-email action, GitHub, and LinkedIn contact links.",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <SectionHeader
          as="h1"
          badge="Get In Touch"
          title="Contact"
          subtitle="Reach out directly via email or connect on GitHub and LinkedIn."
        />

        <div className="max-w-3xl">
          <ContactActions />
        </div>
      </Container>
    </div>
  );
}
