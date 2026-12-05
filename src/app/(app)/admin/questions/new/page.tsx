import { auth } from '@/lib/auth';
import { isAdmin } from '@/lib/roles';
import { taxonomyRepository } from '@/server/repositories/taxonomy.repository';
import { samplePaperRepository } from '@/server/repositories/sample-paper.repository';
import { QuestionForm } from '../question-form';

export const dynamic = 'force-dynamic';

export default async function NewQuestionPage() {
  const [session, examRows, paperOptions] = await Promise.all([auth(), taxonomyRepository.listExams(), samplePaperRepository.listForPicker()]);
  const examOptions = examRows.map(({ exam }) => ({ id: exam.id, name: exam.name }));

  return <QuestionForm mode="create" examOptions={examOptions} paperOptions={paperOptions} canPublish={isAdmin(session!.user.role)} />;
}
