export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/terms', label: 'Terms of Service', pageFile: 'TermsPage' },
  { path: '/privacy', label: 'Privacy Policy', pageFile: 'PrivacyPage' },
  { path: '/refund', label: 'Refund Policy', pageFile: 'RefundPage' },
  { path: '/cancellation', label: 'Cancellation Policy', pageFile: 'CancellationPage' },
];
