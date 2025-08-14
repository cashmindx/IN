// A Genkit flow that generates feedback for a user's business situation, drawing on a knowledge base of corporate sustainability reports.

'use server';

/**
 * @fileOverview Generates business feedback from Natalie, informed by a knowledge base of CSR reports.
 *
 * - `generateFeedback` - A function that generates feedback for a given business situation.
 * - `GenerateFeedbackInput` - The input type for the `generateFeedback` function.
 * - `GenerateFeedbackOutput` - The output type for the `generateFeedback` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFeedbackInputSchema = z.object({
  businessSituation: z
    .string()
    .describe('A description of the user’s business situation, challenges, or goals.'),
});
export type GenerateFeedbackInput = z.infer<typeof GenerateFeedbackInputSchema>;

const GenerateFeedbackOutputSchema = z.object({
  feedback: z
    .string()
    .describe('Constructive feedback and strategic advice from Natalie.'),
});
export type GenerateFeedbackOutput = z.infer<typeof GenerateFeedbackOutputSchema>;

export async function generateFeedback(
  input: GenerateFeedbackInput
): Promise<GenerateFeedbackOutput> {
  return generateFeedbackFlow(input);
}

const knowledgeBase = `
Company,Industry,Report Type,Year,Report Link
Apple,Technology,CSR/ESG Report,2023,https://www.apple.com/environment/
Microsoft,Technology,CSR/ESG Report,2023,https://www.microsoft.com/en-us/sustainability
Saudi Aramco,Energy,Sustainability Report,2023,https://www.aramco.com/en/sustainability
Alphabet (Google),Technology,Sustainability Report,2023,https://sustainability.google/
Amazon,Consumer Discretionary,CSR Report,2023,https://www.aboutamazon.com/sustainability
Tesla,Consumer Discretionary,Impact Report,2023,https://www.tesla.com/sustainability
Berkshire Hathaway,Financials,Sustainability Report,2023,https://www.berkshirehathaway.com/sustainability.html
NVIDIA,Technology,ESG Report,2023,https://www.nvidia.com/en-us/about-nvidia/corporate-social-responsibility/
Meta Platforms (Facebook),Technology,CSR Report,2023,https://about.fb.com/news/2023/04/2023-sustainability-report/
TSMC (Taiwan Semiconductor Manufacturing Company),Technology,Sustainability Report,2023,https://www.tsmc.com/english/csr
Johnson & Johnson,Healthcare,CSR Report,2023,https://www.jnj.com/sustainability
ExxonMobil,Energy,Sustainability Report,2023,https://corporate.exxonmobil.com/sustainability
JPMorgan Chase,Financials,CSR Report,2023,https://www.jpmorganchase.com/corporate/social-responsibility/corporate-social-responsibility.htm
Walmart,Consumer Staples,Sustainability Report,2023,https://corporate.walmart.com/sustainability
Procter & Gamble,Consumer Staples,Sustainability Report,2023,https://us.pg.com/sustainability/
UnitedHealth Group,Healthcare,Sustainability Report,2023,https://www.unitedhealthgroup.com/sustainability.html
Chevron,Energy,Sustainability Report,2023,https://www.chevron.com/sustainability
Visa,Financials,CSR Report,2023,https://usa.visa.com/about-visa/sustainability.html
Johnson Controls,Industrials,Sustainability Report,2023,https://www.johnsoncontrols.com/sustainability
Pfizer,Healthcare,Sustainability Report,2023,https://www.pfizer.com/sustainability
Home Depot,Consumer Discretionary,Sustainability Report,2023,https://corporate.homedepot.com/sustainability
Coca-Cola,Consumer Staples,Sustainability Report,2023,https://www.cokecce.com/sustainability
PepsiCo,Consumer Staples,Sustainability Report,2023,https://www.pepsico.com/sustainability
AbbVie,Healthcare,Sustainability Report,2023,https://www.abbvie.com/sustainability.html
Merck & Co.,Healthcare,Sustainability Report,2023,https://www.merck.com/sustainability/
Intel,Technology,Sustainability Report,2023,https://www.intel.com/content/www/us/en/corporate-responsibility/corporate-responsibility.html
Cisco Systems,Technology,Sustainability Report,2023,https://www.cisco.com/c/en/us/about/csr.html
Oracle,Technology,Sustainability Report,2023,https://www.oracle.com/corporate/citizenship/
Abbott Laboratories,Healthcare,Sustainability Report,2023,https://www.abbott.com/corpnewsroom/health-and-safety.html
Wells Fargo,Financials,Sustainability Report,2023,https://www.wellsfargo.com/about/corporate-responsibility/
Novo Nordisk,Healthcare,Sustainability Report,2023,https://www.novonordiskfonden.com/en/sustainability/
L'Oréal,Consumer Staples,Sustainability Report,2023,https://www.loreal.com/en/articles/sustainability/
Shell,Energy,Sustainability Report,2023,https://www.shell.com/sustainability.html
Unilever,Consumer Staples,Sustainability Report,2023,https://www.unilever.com/sustainable-living/
Lockheed Martin,Industrials,Sustainability Report,2023,https://www.lockheedmartin.com/en-us/who-we-are/sustainability.html
SAP,Technology,Sustainability Report,2023,https://www.sap.com/about/sustainability.html
Bristol-Myers Squibb,Healthcare,Sustainability Report,2023,https://www.bms.com/sustainability.html
Caterpillar,Industrials,Sustainability Report,2023,https://www.caterpillar.com/sustainability.html
Medtronic,Healthcare,Sustainability Report,2023,https://www.medtronic.com/us-en/about/corporate-social-responsibility.html
Texas Instruments,Technology,Sustainability Report,2023,https://www.ti.com/corp/docs/company/sustainability/
Thermo Fisher Scientific,Healthcare,Sustainability Report,2023,https://www.thermofisher.com/us/en/home/about-us/sustainability.html
Salesforce,Technology,Sustainability Report,2023,https://www.salesforce.com/company/sustainability/
General Electric,Industrials,Sustainability Report,2023,https://www.ge.com/sustainability
3M,Industrials,Sustainability Report,2023,https://www.3m.com/3M/en_US/company-us/sustainability/
Honeywell,Industrials,Sustainability Report,2023,https://www.honeywell.com/en-us/sustainability
LVMH,Consumer Discretionary,Sustainability Report,2023,https://www.lvmh.com/group/lvmh-commitments/
Cigna,Healthcare,Sustainability Report,2023,https://www.cigna.com/about-us/sustainability/
AstraZeneca,Healthcare,Sustainability Report,2023,https://www.astrazeneca.com/sustainability.html
HSBC,Financials,Sustainability Report,2023,https://www.hsbc.com/sustainability
BASF,Materials,Sustainability Report,2023,https://www.basf.com/global/en/sustainability.html
Siemens,Industrials,Sustainability Report,2023,https://new.siemens.com/global/en/company/sustainability.html
Nestlé,Consumer Staples,Sustainability Report,2023,https://www.nestle.com/csv
Roche,Healthcare,Sustainability Report,2023,https://www.roche.com/sustainability.htm
Mondelez International,Consumer Staples,Sustainability Report,2023,https://www.mondelezinternational.com/sustainability
Colgate-Palmolive,Consumer Staples,Sustainability Report,2023,https://www.colgatepalmolive.com/en-us/sustainability
H&M Group,Consumer Discretionary,Sustainability Report,2023,https://hmgroup.com/sustainability/
Volkswagen,Consumer Discretionary,Sustainability Report,2023,https://www.volkswagenag.com/en/sustainability.html
Sony,Technology,Sustainability Report,2023,https://www.sony.net/SonyInfo/csr_report/
`;

const generateFeedbackPrompt = ai.definePrompt({
  name: 'generateFeedbackPrompt',
  input: {schema: GenerateFeedbackInputSchema},
  prompt: `You are Natalie, a world-class business consultant specializing in corporate social responsibility (CSR), ESG, and sustainability strategies.

  You have access to a knowledge base of sustainability reports from leading global companies. When a user describes their business situation, your task is to provide expert feedback and actionable advice, drawing insights and examples from this knowledge base.

  Analyze the user's situation and provide feedback. If relevant, cite examples from the provided list of companies (e.g., "Similar to how Apple approaches its supply chain..." or "Microsoft's annual CSR report highlights the importance of...").

  Your response must be in a valid JSON format, with a single key "feedback" that contains your full response as a string.
  
  For example:
  {
    "feedback": "Based on your situation, you could consider implementing a supplier code of conduct, similar to what is detailed in Apple's CSR report. This would involve..."
  }

  Knowledge Base of CSR/Sustainability Reports:
  ---
  ${knowledgeBase}
  ---

  User's Business Situation:
  {{{businessSituation}}}
  `,
});

const generateFeedbackFlow = ai.defineFlow(
  {
    name: 'generateFeedbackFlow',
    inputSchema: GenerateFeedbackInputSchema,
    outputSchema: GenerateFeedbackOutputSchema,
  },
  async input => {
    const response = await generateFeedbackPrompt(input);
    const textResponse = response.text;
    
    if (!textResponse) {
        throw new Error("The AI failed to generate any response.");
    }
    
    try {
      // The model might return the JSON wrapped in markdown, so we need to extract it.
      const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
          throw new Error("The AI response did not contain valid JSON.");
      }
      const jsonString = jsonMatch[0];
      const parsed = JSON.parse(jsonString);
      
      // Now, we validate the parsed object against our schema.
      const validationResult = GenerateFeedbackOutputSchema.safeParse(parsed);
      if (!validationResult.success) {
          throw new Error(`The AI response did not match the expected format: ${validationResult.error.message}`);
      }
      
      return validationResult.data;

    } catch(e: any) {
        console.error("Error parsing AI response:", e);
        // We can create a fallback feedback message
        return { feedback: textResponse };
    }
  }
);
