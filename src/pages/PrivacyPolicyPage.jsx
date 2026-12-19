import React from 'react';
import LegalPage from '../components/common/LegalPage';
import { useSite } from '../services/siteContent';

export const PrivacyPolicyPage = () => <LegalPage content={useSite().sections.privacyPolicy} />;

export default PrivacyPolicyPage;
