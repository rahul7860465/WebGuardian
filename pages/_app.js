import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import SalesSupportChat from '../components/SalesSupportChat';
import AnimatedBlobs from '../components/AnimatedBlobs';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <AnimatedBlobs />
      <Navbar />
      <Component {...pageProps} />
      <Footer />
      <ScrollToTop />
      <SalesSupportChat />
    </>
  );
}

export default MyApp;
