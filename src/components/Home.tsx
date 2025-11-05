import Layout from "./Layout";
import Container from "./Container";
import Hero from "./Hero";
import Triad from "./Triad";
import Data from "./Data";
import Auth from "./Auth";
import Passwords from "./Passwords";
import Phishing from "./Phishing";
import Social from "./Social";
import Threats from "./Threats";

export default function Home() {
  return (
    <>
      <Layout>
        <Container className="mt-12 mb-8 min-h-screen flex flex-col">
          <Hero />
          <Triad />
          <Data />
          <Auth />
          <Passwords />
          <Phishing />
          <Social />
          <Threats />
        </Container>
      </Layout>
    </>
  )
}
