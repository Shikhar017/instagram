import{
    Html,
    Head,
    Font,
    Preview,
    Row,
    Section,
    Text,
    Heading,
    Button,
} from '@react-email/components';

interface VerificationEmailProp{
    username:string;
    password:string;
}

export default function verificationEmail({username,password}:VerificationEmailProp){
    return(
        <Html lang="en" dir="ltr">
            <Head>
                <title>Verification Code</title>
                <Font
                   fontFamily="Roboto"
                   fallbackFontFamily="Verdana"
                   webFont={{
                       url:'https://fonts.gstatic.com/s/roboto/v27/KFomCnqEu92FrlMu4mxKKTU1Kg.woff2',
                       format:'woff2',
                  }}
                   fontWeight={400}
                   fontStyle="normal"
                />
            </Head>
            <Preview>Info</Preview>
            <Section>
                <h1> Username: {username}</h1>
                <h1>password:{password}</h1>
            </Section>
        </Html>
    );
}