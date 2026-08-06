import Link from 'next/link';
import type { Metadata, ResolvingMetadata } from 'next';
import type { ReactNode } from 'react';
import { LegalShell } from '@/components/LegalShell';
import type { Locale } from '@/lib/i18n';
import { getLocale } from '@/lib/locale.server';
import { EDITOR } from '@/lib/editorial';
import { CONTACT_EMAIL } from '@/lib/env';

/**
 * Who writes the health articles, and who checks them.
 *
 * Health pages are held to a standard about demonstrable expertise, and the
 * first thing that standard asks is who is behind the writing. Every article
 * byline points here, so this page has to answer it plainly — including the
 * part where the writer is not a doctor. Overstating that would be the one
 * mistake worth more than the page.
 */

interface Content {
  title: string;
  intro: string;
  lastUpdated: string;
  body: ReactNode;
}

const LAST_UPDATED_FR = '7 août 2026';

const fr: Content = {
  title: 'Notre démarche éditoriale',
  intro: 'Qui écrit les articles santé de Snaptle, et qui les vérifie.',
  lastUpdated: LAST_UPDATED_FR,
  body: (
    <>
      <h2>Qui écrit</h2>
      <p>
        Les articles santé de Snaptle sont rédigés par <strong>{EDITOR.name}</strong>,
        fondateur et responsable éditorial de la plateforme, à partir de la
        littérature médicale de référence.
      </p>
      <p>
        <strong>{EDITOR.name} n’est pas médecin.</strong> Nous le disons ici
        parce qu’une page qui parle de votre corps doit dire d’où elle vient. La
        rédaction relève de lui&nbsp;; l’exactitude médicale relève des médecins
        qui signent, et d’eux seuls.
      </p>

      <h2>Comment un article est écrit</h2>
      <p>
        Chaque article part d’une question que les patients posent réellement.
        Il est écrit à partir d’ouvrages d’anatomie et de pathologie, et les
        travaux consultés sont <strong>cités en bas de chaque article</strong>.
        Un article sur une maladie qui ne cite rien est indiscernable d’un
        article inventé par une machine&nbsp;: c’est vrai pour vous comme pour
        le médecin à qui nous demandons d’y apposer son nom.
      </p>

      <h2>Comment il est vérifié</h2>
      <p>
        Un médecin accrédité relit ensuite l’article et le signe. Sa
        relecture prend l’une de trois formes, affichée telle quelle&nbsp;:
      </p>
      <ul>
        <li>
          <strong>Validé</strong> — le médecin confirme le contenu sans
          modification.
        </li>
        <li>
          <strong>Rectifié</strong> — le médecin a corrigé une erreur avant
          publication.
        </li>
        <li>
          <strong>Enrichi</strong> — le médecin a ajouté un élément qui
          manquait.
        </li>
      </ul>
      <p>
        Le nom de chaque médecin est affiché et renvoie à sa page, pour que vous
        puissiez vérifier qui il est. Un relecteur que vous ne pouvez pas
        retrouver n’est pas une garantie.
      </p>
      <p>
        Un article <strong>non encore relu</strong> reste identifiable&nbsp;: il
        ne porte aucun nom de médecin. En l’absence de signature, appuyez-vous
        sur les sources citées et sur votre propre médecin.
      </p>

      <h2>Ce que ces articles ne sont pas</h2>
      <p>
        Ce sont des informations générales. Elles ne remplacent pas une
        consultation, ne constituent pas un diagnostic et ne prescrivent aucun
        traitement. Si vous avez un symptôme, consultez un médecin&nbsp;; vous
        pouvez en{' '}
        <Link href="/">trouver un près de chez vous</Link>.
      </p>

      <h2>Une erreur&nbsp;?</h2>
      <p>
        Signalez-la à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        Une erreur médicale signalée est corrigée avant d’être discutée.
      </p>
      <h2>Vous êtes médecin&nbsp;?</h2>
      <p>
        Relire un article prend quelques minutes et votre nom apparaît en
        signature, avec un lien vers votre page. Écrivez-nous à la même adresse.
      </p>
    </>
  ),
};

const en: Content = {
  title: 'Our editorial process',
  intro: 'Who writes Snaptle’s health articles, and who checks them.',
  lastUpdated: '7 August 2026',
  body: (
    <>
      <h2>Who writes</h2>
      <p>
        Snaptle’s health articles are written by <strong>{EDITOR.name}</strong>,
        the platform’s founder and editor, from the standard medical literature.
      </p>
      <p>
        <strong>{EDITOR.name} is not a doctor.</strong> We say so here because a
        page about your body should tell you where it came from. The writing is
        his; the medical accuracy belongs to the doctors who sign it, and to
        them alone.
      </p>

      <h2>How an article is written</h2>
      <p>
        Every article starts from a question patients actually ask. It is
        written from anatomy and pathology texts, and the works consulted are{' '}
        <strong>cited at the foot of each article</strong>. An article about a
        disease that cites nothing is indistinguishable from one a machine
        invented — that is true for you, and for the doctor we ask to put their
        name to it.
      </p>

      <h2>How it is checked</h2>
      <p>
        An accredited doctor then reads the article and signs it. Their review
        takes one of three forms, shown as it happened:
      </p>
      <ul>
        <li><strong>Approved</strong> — confirmed without changes.</li>
        <li><strong>Corrected</strong> — an error was fixed before publication.</li>
        <li><strong>Expanded</strong> — something missing was added.</li>
      </ul>
      <p>
        Each doctor’s name is shown and links to their page, so you can check
        who they are. A reviewer you cannot look up is not a guarantee.
      </p>
      <p>
        An article <strong>not yet reviewed</strong> stays identifiable: it
        carries no doctor’s name. Without a signature, rely on the cited sources
        and on your own doctor.
      </p>

      <h2>What these articles are not</h2>
      <p>
        They are general information. They do not replace a consultation, are
        not a diagnosis, and prescribe no treatment. If you have a symptom, see
        a doctor — you can <Link href="/">find one near you</Link>.
      </p>

      <h2>Found an error?</h2>
      <p>
        Report it to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. A
        reported medical error is corrected before it is debated.
      </p>
      <h2>Are you a doctor?</h2>
      <p>
        Reviewing an article takes a few minutes and your name appears in the
        byline, linked to your page. Write to the same address.
      </p>
    </>
  ),
};

const ar: Content = {
  title: 'منهجيتنا التحريرية',
  intro: 'من يكتب مقالات Snaptle الصحية، ومن يتحقق منها.',
  lastUpdated: '٧ غشت ٢٠٢٦',
  body: (
    <>
      <h2>من يكتب</h2>
      <p>
        مقالات Snaptle الصحية يكتبها <strong>زكرياء مخخاص</strong>، مؤسس
        المنصة والمسؤول التحريري بها، انطلاقًا من المراجع الطبية المعتمدة.
      </p>
      <p>
        <strong>زكرياء مخخاص ليس طبيبًا.</strong> نقولها هنا لأن صفحة تتحدث عن
        جسدك يجب أن تخبرك من أين أتت. الصياغة مسؤوليته؛ أما الدقة الطبية
        فمسؤولية الأطباء الذين يوقّعون المقال، وهم وحدهم.
      </p>

      <h2>كيف يُكتب المقال</h2>
      <p>
        كل مقال ينطلق من سؤال يطرحه المرضى فعلًا، ويُكتب اعتمادًا على كتب
        التشريح وعلم الأمراض، مع <strong>ذكر المصادر في أسفل كل مقال</strong>.
        مقال عن مرض بلا مصادر لا يمكن تمييزه عن مقال اخترعته آلة.
      </p>

      <h2>كيف يتم التحقق منه</h2>
      <p>يقرأ طبيب معتمد المقال ثم يوقّعه، وتأخذ مراجعته أحد ثلاثة أشكال:</p>
      <ul>
        <li><strong>مُصادق عليه</strong> — أكّد المحتوى دون تعديل.</li>
        <li><strong>مُصحَّح</strong> — صحّح خطأ قبل النشر.</li>
        <li><strong>مُثرى</strong> — أضاف عنصرًا كان ناقصًا.</li>
      </ul>
      <p>
        اسم كل طبيب معروض ويحيل إلى صفحته حتى تتحقق منه بنفسك. مراجِع لا يمكنك
        العثور عليه ليس ضمانة.
      </p>
      <p>
        المقال <strong>الذي لم تتم مراجعته بعد</strong> يبقى مميزًا: لا يحمل
        اسم أي طبيب. في غياب التوقيع، اعتمد على المصادر المذكورة وعلى طبيبك.
      </p>

      <h2>ما ليست عليه هذه المقالات</h2>
      <p>
        هي معلومات عامة. لا تعوّض استشارة طبية، وليست تشخيصًا، ولا تصف أي علاج.
        إذا كان لديك عرض، استشر طبيبًا — يمكنك{' '}
        <Link href="/">إيجاد واحد قريب منك</Link>.
      </p>

      <h2>وجدت خطأ؟</h2>
      <p>
        أبلغنا على <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        الخطأ الطبي المُبلَّغ عنه يُصحَّح قبل أن يُناقَش.
      </p>
      <h2>هل أنت طبيب؟</h2>
      <p>
        مراجعة مقال تستغرق دقائق، ويظهر اسمك في التوقيع مع رابط إلى صفحتك.
        اكتب لنا على العنوان نفسه.
      </p>
    </>
  ),
};

// Darija shares this page with MSA on purpose: it is a formal statement of
// process, the register every Darija speaker also reads, and a half-colloquial
// accountability page reads as less accountable, not more approachable.
const CONTENT: Record<Locale, Content> = { fr, en, ar, ary: ar };

export async function generateMetadata(
  _props: unknown,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const c = CONTENT[await getLocale()];
  return {
    title: c.title,
    description: c.intro,
    alternates: { canonical: '/editorial' },
  };
}

export default async function EditorialPage() {
  const c = CONTENT[await getLocale()];
  return (
    <LegalShell title={c.title} intro={c.intro} lastUpdated={c.lastUpdated}>
      {c.body}
    </LegalShell>
  );
}
