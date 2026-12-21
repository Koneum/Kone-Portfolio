import React from 'react'
import {
    Html,
    Body,
    Head,
    Hr,
    Container,
    Preview,
    Section,
    Text,
    Heading,
} from '@react-email/components';
import { Tailwind } from '@react-email/components';

type EmailNameProps ={
    name: string,
    email: string,
    inquiry: string,
    message: string,
}

const EmailNameProps = ({
    name, email, inquiry, message,
  }: EmailNameProps) => {
  return (
    <Html>
      <Head>
        <Preview>New message from your portfolio</Preview>
        <Tailwind>
          <Body>
            <Container>
              <Section>
                <Heading>You received a new message from your portfolio</Heading>
                <Text><strong>From:</strong> {name} ({email})</Text>
                <Text><strong>Inquiry:</strong> {inquiry}</Text>
                <Hr />
                <Text>{message}</Text>
              </Section>
            </Container>
          </Body>
        </Tailwind>
      </Head>
    </Html>
  )
}

export default EmailNameProps
