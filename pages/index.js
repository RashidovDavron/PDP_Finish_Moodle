// pages/index.js
'use client';
import Layout from '../components/Layout';
import HomeClient from '../components/HomeClient/index.js';

export default function DashboardPage() {
  return (
    <Layout>
      <HomeClient />
    </Layout>
  );
}
