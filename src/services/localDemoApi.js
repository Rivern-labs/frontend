import { bootstrapFallback, demoSources, productSettings } from '../data/mockData.js';

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

function answerForQuery(query) {
  return {
    title: query.length > 48 ? `${query.slice(0, 48)}...` : query,
    answer:
      `For "${query}", start by identifying the governing jurisdiction, the parties' roles, and the operational facts that change the legal analysis. ` +
      'Jolly AI separates the answer into rule, application, risk, and next steps, with sources available in the right panel. For drafting tasks, the same context can become a structured clause, checklist, or full document.',
    sources: demoSources,
    followUps: ['Draft related language', 'Create a checklist', 'Explain the risk level'],
  };
}

export const localDemoApi = {
  async getBootstrap() {
    await delay(180);
    return structuredClone(bootstrapFallback);
  },
  async ask({ query }) {
    await delay(520);
    return answerForQuery(query);
  },
  async createDraft(payload) {
    await delay(420);
    return {
      title: payload.templateName,
      body:
        `# ${payload.templateName}\n\nPrepared for: ${payload.counterparty || 'Counterparty'}\n\n` +
        `Purpose: ${payload.purpose || 'Legal business purpose'}\n\n` +
        '1. Definitions\n2. Obligations\n3. Term and termination\n4. Confidentiality and data protection\n5. Governing law\n\nReview with counsel before signature.',
    };
  },
  async signIn() {
    await delay(240);
    return { token: 'demo-token', userId: 'demo-user', email: productSettings.user.email };
  },
  async signUp({ email }) {
    await delay(280);
    return { token: 'demo-token', userId: 'demo-user', email };
  },
  async health() {
    await delay(120);
    return 'Health check passed';
  },
  async ingestDocument() {
    await delay(420);
    return 'PDF received for ingestion';
  },
};
