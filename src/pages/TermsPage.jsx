import React from 'react';
import LegalPage from '../components/common/LegalPage';
import { useSite } from '../services/siteContent';

export const TermsPage = () => <LegalPage content={useSite().sections.terms} />;

export default TermsPage;
