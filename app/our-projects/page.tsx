import { db } from '@/lib/db';
import ProjectsPage from '@/components/site/ProjectsPage';

export const revalidate = 60;

type ProjectPageItem = {
  id: string;
  title: string;
  businessName: string | null;
  homeownerName: string | null;
  projectType: string | null;
  location: string | null;
  shortDescription: string | null;
  story: string | null;
  productUsed: string | null;
  imageUrl: string;
  sortOrder: number;
  isFeatured: boolean;
  createdAt: Date;
};

async function getProjects(): Promise<ProjectPageItem[]> {
  try {
    return await db.project.findMany({
      where: {
        isActive: true,
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        title: true,
        businessName: true,
        homeownerName: true,
        projectType: true,
        location: true,
        shortDescription: true,
        story: true,
        productUsed: true,
        imageUrl: true,
        sortOrder: true,
        isFeatured: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error('Projects page DB error:', error);

    return [];
  }
}

export default async function OurProjectsPage() {
  const projects = await getProjects();

  return <ProjectsPage projects={projects} />;
}
