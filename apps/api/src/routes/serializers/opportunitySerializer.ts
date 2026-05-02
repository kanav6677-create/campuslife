export const serializeOpportunity = (item: any) => ({
  id: item._id?.toString() ?? item.id,
  title: item.title,
  organizer: item.organizer,
  deadline: new Date(item.deadline).toISOString(),
  prize: item.prize,
  eligibility: item.eligibility,
  registrationLink: item.registrationLink,
  tags: item.tags ?? [],
  type: item.type,
  source: item.source,
  sourceUrl: item.sourceUrl,
  aiInsights: item.aiInsights
});
