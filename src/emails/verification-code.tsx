import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Preview,
  Hr,
} from "@react-email/components";

interface VerificationCodeEmailProps {
  name: string;
  code: string;
}

export default function VerificationCodeEmail({
  name,
  code,
}: VerificationCodeEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Your verification code: {code}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Verify your email</Heading>
          <Text style={text}>Hi {name},</Text>
          <Text style={text}>
            Use the following code to verify your email and generate your
            feedback questionnaire link:
          </Text>
          <Section style={codeSection}>
            <Text style={codeText}>{code}</Text>
          </Section>
          <Text style={text}>This code expires in 10 minutes.</Text>
          <Hr style={hr} />
          <Text style={footer}>
            If you didn&apos;t request this code, you can safely ignore this
            email.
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

const text: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#484848",
};

const codeSection: React.CSSProperties = {
  background: "#f4f4f5",
  borderRadius: "8px",
  padding: "16px",
  textAlign: "center" as const,
  margin: "24px 0",
};

const codeText: React.CSSProperties = {
  fontSize: "36px",
  fontWeight: "bold",
  letterSpacing: "8px",
  color: "#1a1a1a",
  fontFamily: "monospace",
  margin: "0",
};

const hr: React.CSSProperties = {
  borderColor: "#e6ebf1",
  margin: "24px 0",
};

const footer: React.CSSProperties = {
  fontSize: "13px",
  color: "#9ca299",
};
