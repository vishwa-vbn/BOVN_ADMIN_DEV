// app/api/partners/[id]/activities/route.ts
import { NextResponse } from 'next/server';
import Activity from '../../../../../lib/models/activity';
import { Partner } from '../../../../../lib/models/partner';
import { activitySchema } from '../../../../../lib/schemas/activity';
import * as z from 'zod';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: Request,
  context: RouteContext
) {
  const params = await context.params;
  const { id } = params;

  const partner = await Partner.findByPk(id);
  if (!partner) {
    return NextResponse.json({ error: 'Partner not found' }, { status: 404 });
  }

  const activities = await Activity.findAll({
    where: { partnerId: id },
  });

  return NextResponse.json(activities);
}

export async function POST(
  request: Request,
  context: RouteContext
) {
  const params = await context.params;
  const { id: partnerId } = params;

  try {
    const body = await request.json();

    // Validate input data (client should NOT send partnerId)
    const validatedData = activitySchema.parse(body);

    // Create activity – now partnerId is correctly set
    const activity = await Activity.create({
      ...validatedData,
      partnerId,           // ← this will now be the real UUID
    });

    return NextResponse.json(activity, { status: 201 });
  } catch (error) {
    console.error('Activity creation failed:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          issues: error.issues.map(issue => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create activity' },
      { status: 500 }
    );
  }
}