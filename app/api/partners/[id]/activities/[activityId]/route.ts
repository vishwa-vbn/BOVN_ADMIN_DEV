import { NextResponse } from 'next/server';
import Activity from '../../../../../../lib/models/activity';
import { activitySchema } from '../../../../../../lib/schemas/activity';
import ImageKit from 'imagekit';

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
});

export async function GET(
  request: Request,
  { params }: { params: { id: string; activityId: string } }
) {
  const { id: partnerId, activityId } = params;

  console.log('[GET] Partner ID:', partnerId, 'Activity ID:', activityId);

  const activity = await Activity.findOne({
    where: { id: activityId, partnerId },
  });

  if (!activity) {
    return NextResponse.json({ error: 'Activity not found' }, { status: 404 });
  }

  return NextResponse.json(activity);
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string; activityId: string }> }
) {
  const { id: partnerId, activityId } = await context.params;

  console.log('[PUT] Partner ID:', partnerId, 'Activity ID:', activityId);

  if (!activityId?.trim()) {
    return NextResponse.json({ error: 'Invalid activity ID' }, { status: 400 });
  }

  try {
    const body = await request.json();
    const data = activitySchema.partial().parse(body);

    const current = await Activity.findOne({
      where: { id: activityId, partnerId },
    });

    if (!current) {
      return NextResponse.json({ error: 'Activity not found' }, { status: 404 });
    }

    if (data.imageId && data.imageId !== current.imageId && current.imageId) {
      try {
        await imagekit.deleteFile(current.imageId);
      } catch (err) {
        console.error('Failed to delete old ImageKit file:', err);
      }
    }

    await current.update(data);

    const updated = await Activity.findByPk(activityId);

    return NextResponse.json(updated);
  } catch (error) {
    console.error('PUT activity error:', error);
    return NextResponse.json(
      { error: 'Failed to update activity' },
      { status: 500 }
    );
  }
}


export async function DELETE(
  request: Request,
  { params }: { params: { id: string; activityId: string } }
) {
  const { id: partnerId, activityId } = params;

  console.log('[DELETE] Partner ID:', partnerId, 'Activity ID:', activityId);

  if (!activityId?.trim()) {
    return NextResponse.json({ error: 'Invalid activity ID' }, { status: 400 });
  }

  const activity = await Activity.findOne({
    where: { id: activityId, partnerId },
  });

  if (!activity) {
    return NextResponse.json({ error: 'Activity not found' }, { status: 404 });
  }

  if (activity.imageId) {
    try {
      await imagekit.deleteFile(activity.imageId);
    } catch (err) {
      console.error('Failed to delete ImageKit file:', err);
    }
  }

  await activity.destroy();

  return new NextResponse(null, { status: 204 });
}