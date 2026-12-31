import { LegalContent } from './types';

export const legalEn: LegalContent = {
  privacy: {
    title: 'Privacy Policy',
    lastUpdatedLabel: 'Last updated',
    lastUpdated: 'December 31, 2026',
    backToApp: '← Back to ExcelInsight',
    otherDocLinkLabel: 'Terms of Service',
    sections: [
      { heading: '1. Overview', body: 'ExcelInsight ("we", "our", or "the Service") is a free, browser-based Excel and CSV analytics tool. This Privacy Policy explains what limited information is collected when you use ExcelInsight and how it is handled.' },
      { heading: '2. Files & Data You Upload', body: 'Files you upload to ExcelInsight (.xlsx, .xls, .csv) are processed entirely within your web browser. <strong>Your spreadsheet data is never uploaded to our servers, stored, or shared with any third party.</strong> When you close or refresh the page, the file and all derived analysis are discarded from memory.' },
      { heading: '3. Local Storage', body: 'We store small preferences (selected theme and language) in your browser\'s <code>localStorage</code> so the site remembers your settings on your next visit. This data never leaves your device.' },
      { heading: '4. Cookies & Analytics', body: 'ExcelInsight uses Google Analytics and Vercel Web Analytics to understand how the site is used. They record page views and interactions, along with technical details such as device, browser and approximate location. We also send usage events, such as loading a file, adding a chart or exporting a report, with details like the file type, row and column counts, chart type and whether it succeeded. <strong>File names, column names and cell values are never sent.</strong> Google Analytics sets cookies; Vercel Web Analytics does not. You can opt out of Google Analytics with the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out add-on</a> or by blocking cookies in your browser. Other third-party services described below may set their own cookies.' },
      { heading: '5. Advertising — Google AdSense', body: 'We use Google AdSense to display advertisements. Google and its partners may use cookies and similar technologies to serve ads based on your prior visits to this and other websites. You may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> or <a href="https://www.aboutads.info/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.' },
      { heading: '6. Third-Party Services', body: 'Beyond the analytics providers above and Google AdSense, we do not knowingly share any information with third parties. Hosting infrastructure may collect standard web logs (IP address, user agent, request timestamps) for security and reliability purposes.' },
      { heading: '7. Children\'s Privacy', body: 'ExcelInsight is not directed to children under 13, and we do not knowingly collect personal information from children.' },
      { heading: '8. Your Rights', body: 'Because we do not collect or store personal data on our servers, there is generally nothing for us to delete on your behalf. You can clear browser-side preferences at any time by clearing your browser\'s site data.' },
      { heading: '9. Changes to This Policy', body: 'We may update this Privacy Policy from time to time. The "Last updated" date at the top of this page indicates when the latest revision was made.' },
      { heading: '10. Contact', body: 'Questions about this policy? Email us at <a href="mailto:hello@excelinsight.xyz">hello@excelinsight.xyz</a>.' },
    ],
  },
  terms: {
    title: 'Terms of Service',
    lastUpdatedLabel: 'Last updated',
    lastUpdated: 'April 17, 2026',
    backToApp: '← Back to ExcelInsight',
    otherDocLinkLabel: 'Privacy Policy',
    sections: [
      { heading: '1. Acceptance of Terms', body: 'By accessing or using ExcelInsight ("the Service"), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Service.' },
      { heading: '2. Description of Service', body: 'ExcelInsight is a free, browser-based tool that lets users upload Excel and CSV files to generate charts, statistics, and dashboards. All file processing occurs locally in your browser.' },
      { heading: '3. Acceptable Use', body: 'You agree not to use the Service to:<ul><li>Violate any applicable law, regulation, or third-party rights.</li><li>Upload files containing malicious code or attempt to disrupt the Service.</li><li>Reverse-engineer, scrape, or attempt to extract source code beyond what is publicly available.</li><li>Misrepresent the Service or use it in a way that could harm other users.</li></ul>' },
      { heading: '4. Your Content', body: 'You retain all rights to files and data you process through ExcelInsight. Because processing happens locally, we do not receive or store your content. You are solely responsible for ensuring you have the right to use any data you upload.' },
      { heading: '5. Intellectual Property', body: 'The Service, including its design, branding, and code, is owned by ExcelInsight and its licensors. You may not copy, modify, distribute, or create derivative works without permission, except as expressly allowed by applicable open-source licenses.' },
      { heading: '6. Disclaimer of Warranties', body: 'The Service is provided <strong>"as is" and "as available"</strong> without warranties of any kind, express or implied. We do not guarantee that the Service will be uninterrupted, error-free, or that the analytics generated will be accurate, complete, or suitable for any particular purpose.' },
      { heading: '7. Limitation of Liability', body: 'To the maximum extent permitted by law, ExcelInsight and its operators shall not be liable for any indirect, incidental, consequential, or punitive damages arising out of or related to your use of the Service, including loss of data, profits, or business opportunities.' },
      { heading: '8. Third-Party Services & Ads', body: 'The Service may display advertisements served by Google AdSense or other third-party providers. We are not responsible for the content of any third-party ads or the practices of advertisers.' },
      { heading: '9. Modifications', body: 'We may update these Terms at any time. Continued use of the Service after changes are posted constitutes your acceptance of the revised Terms.' },
      { heading: '10. Termination', body: 'We may suspend or discontinue the Service (or your access to it) at any time, with or without notice, for any reason.' },
      { heading: '11. Governing Law', body: 'These Terms shall be governed by and construed in accordance with applicable local laws, without regard to conflict-of-law principles.' },
      { heading: '12. Contact', body: 'Questions about these Terms? Email us at <a href="mailto:hello@excelinsight.xyz">hello@excelinsight.xyz</a>.' },
    ],
  },
};
