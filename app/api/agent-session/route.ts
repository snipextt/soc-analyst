import { NotFoundError, ai, sessions, type Actor } from '@wacht/backend';
import { requireAuth } from '@wacht/nextjs/server';

const SOC_AGENT_ID = process.env.WACHT_SOC_AGENT_ID;

async function findActor(subjectType: string, externalKey: string): Promise<Actor | null> {
  try {
    const lookup = await ai.lookupActor({
      subject_type: subjectType,
      external_key: externalKey,
    });

    return lookup.actor;
  } catch (error) {
    if (error instanceof NotFoundError) {
      return null;
    }

    throw error;
  }
}

export async function POST(request: Request) {
  const auth = await requireAuth(request);

  if (!auth.userId) {
    return Response.json({ error: 'Authentication required.' }, { status: 401 });
  }

  if (!SOC_AGENT_ID) {
    return Response.json({ error: 'WACHT_SOC_AGENT_ID is not configured.' }, { status: 500 });
  }

  const externalKey = auth.userId;
  const actor =
    (await findActor('user', externalKey)) ??
    (await ai.createActor({
      subject_type: 'user',
      external_key: externalKey,
      display_name: externalKey,
      metadata: {
        source: 'soc-agent',
      },
    }));

  const ticket = await sessions.createSessionTicket({
    ticket_type: 'agent_access',
    agent_ids: [SOC_AGENT_ID],
    actor_id: String(actor.id),
    expires_in: 900,
  });

  return Response.json({
    url: ticket.url,
    expires_at: ticket.expires_at,
  });
}
