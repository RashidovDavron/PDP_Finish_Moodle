import Layout from '@/components/Layout';
import '@/styles/globals.css';
import { ThemeProvider } from '@mui/material';
import theme from '@/styles/theme';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@/styles/Dashboard.scss';

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider theme={theme}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ThemeProvider>
  );
}
