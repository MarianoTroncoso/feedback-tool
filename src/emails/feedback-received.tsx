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

interface FormattedAnswer {
  question: string;
  type: string;
  value: string | number;
}

interface FeedbackReceivedEmailProps {
  requesterName: string;
  responderFirstName: string;
  responderLastName: string;
  answers: FormattedAnswer[];
}

export default function FeedbackReceivedEmail({
  requesterName,
  responderFirstName,
  responderLastName,
  answers,
}: FeedbackReceivedEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>
        New feedback from {responderFirstName} {responderLastName}
      </Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>New feedback received</Heading>
          <Text style={text}>Hi {requesterName},</Text>
          <Text style={text}>
            <strong>
              {responderFirstName} {responderLastName}
            </strong>{" "}
            submitted feedback for you. Here are their responses:
          </Text>
          <Hr style={hr} />
          {answers.map((a, i) => (
            <Section key={i} style={answerSection}>
              <Text style={questionLabel}>
                {a.type === "Rating" ? "Rating" : "Open-ended"}
              </Text>
              <Text style={questionText}>{a.question}</Text>
              {a.type === "Rating" ? (
                <Text style={ratingValue}>
                  {a.value} / 5 {"  "}
                  {"★".repeat(Number(a.value))}
                  {"☆".repeat(5 - Number(a.value))}
                </Text>
              ) : (
                <Section style={openEndedBox}>
                  <Text style={openEndedText}>{String(a.value)}</Text>
                </Section>
              )}
            </Section>
          ))}
          <Hr style={hr} />
          <Text style={footer}>
            This feedback was submitted through your shareable questionnaire
            link.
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

const hr: React.CSSProperties = {
  borderColor: "#e6ebf1",
  margin: "24px 0",
};

const answerSection: React.CSSProperties = {
  marginBottom: "24px",
};

const questionLabel: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "600",
  color: "#6b7280",
  textTransform: "uppercase" as const,
  letterSpacing: "0.5px",
  margin: "0 0 4px",
};

const questionText: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: "600",
  color: "#1a1a1a",
  margin: "0 0 8px",
};

const ratingValue: React.CSSProperties = {
  fontSize: "20px",
  color: "#2563eb",
  fontWeight: "bold",
  margin: "0",
};

const openEndedBox: React.CSSProperties = {
  background: "#f9fafb",
  borderLeft: "3px solid #2563eb",
  padding: "12px 16px",
  borderRadius: "0 6px 6px 0",
};

const openEndedText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#374151",
  margin: "0",
  whiteSpace: "pre-wrap" as const,
};

const footer: React.CSSProperties = {
  fontSize: "13px",
  color: "#9ca299",
};
