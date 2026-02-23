import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Preview,
  Button,
  Hr,
} from "@react-email/components";

interface QuestionSummary {
  type: string;
  text: string;
}

interface LinkReadyEmailProps {
  name: string;
  link: string;
  questions: QuestionSummary[];
}

export default function LinkReadyEmail({
  name,
  link,
  questions,
}: LinkReadyEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Your feedback questionnaire link is ready</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Your link is ready!</Heading>
          <Text style={text}>Hi {name},</Text>
          <Text style={text}>
            Your feedback questionnaire has been created. Share this link with
            your teammates:
          </Text>
          <Section style={buttonSection}>
            <Button style={button} href={link}>
              Open Questionnaire
            </Button>
          </Section>
          <Section style={linkBox}>
            <Text style={linkText}>{link}</Text>
          </Section>
          <Hr style={hr} />
          <Heading as="h3" style={subheading}>
            Your questions
          </Heading>
          {questions.map((q, i) => (
            <Section key={i} style={questionRow}>
              <Text style={questionType}>{q.type}</Text>
              <Text style={questionText}>{q.text}</Text>
            </Section>
          ))}
          <Hr style={hr} />
          <Text style={footer}>
            Tip: Copy the link above and share it via Slack or Teams. Each
            person who opens it can submit their feedback independently.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main: React.CSSProperties = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
};

const container: React.CSSProperties = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "40px 20px",
  maxWidth: "560px",
  borderRadius: "8px",
};

const heading: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: "bold",
  color: "#1a1a1a",
  marginBottom: "24px",
};

const subheading: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: "600",
  color: "#1a1a1a",
  marginBottom: "12px",
};

const text: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#484848",
};

const buttonSection: React.CSSProperties = {
  textAlign: "center" as const,
  margin: "24px 0 16px",
};

const button: React.CSSProperties = {
  backgroundColor: "#2563eb",
  borderRadius: "6px",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  padding: "12px 24px",
};

const linkBox: React.CSSProperties = {
  background: "#f4f4f5",
  borderRadius: "6px",
  padding: "12px",
  margin: "0 0 24px",
};

const linkText: React.CSSProperties = {
  fontSize: "12px",
  color: "#6b7280",
  wordBreak: "break-all" as const,
  margin: "0",
};

const hr: React.CSSProperties = {
  borderColor: "#e6ebf1",
  margin: "24px 0",
};

const questionRow: React.CSSProperties = {
  marginBottom: "8px",
};

const questionType: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "600",
  color: "#6b7280",
  textTransform: "uppercase" as const,
  letterSpacing: "0.5px",
  margin: "0 0 2px",
};

const questionText: React.CSSProperties = {
  fontSize: "14px",
  color: "#1a1a1a",
  margin: "0 0 12px",
};

const footer: React.CSSProperties = {
  fontSize: "13px",
  color: "#9ca299",
};
