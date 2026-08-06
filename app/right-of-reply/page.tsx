import Link from 'next/link';
import { MODERATION_EMAIL } from '@/lib/env';
import type { Metadata, ResolvingMetadata } from 'next';
import type { ReactNode } from 'react';
import { LegalShell } from '@/components/LegalShell';
import type { Locale } from '@/lib/i18n';
import { getLocale } from '@/lib/locale.server';

interface LegalContent {
  title: string;
  intro: string;
  lastUpdated: string;
  body: ReactNode;
}

const fr: LegalContent = {
  title: 'Droit de réponse',
  intro:
    'Toute personne évaluée peut répondre à un avis la concernant et le contester si besoin.',
  lastUpdated: '15 juillet 2026',
  body: (
    <>
      <p>
        Les avis sur Snaptle vont dans les deux sens et sont publics. Pour
        garantir l’équité, toute personne évaluée dispose d’un droit de réponse
        et d’une voie de contestation. Cette page décrit comment les exercer.
      </p>

      <h2>1. Qui peut répondre</h2>
      <p>
        <strong>Toute partie évaluée — médecin ou patient — peut répondre à un
        avis la concernant.</strong> La réponse est rattachée à l’avis et permet
        d’apporter votre point de vue de manière visible et transparente.
      </p>

      <h2>2. Comment soumettre une réponse</h2>
      <ul>
        <li>Ouvrez l’avis concerné depuis votre espace sur Snaptle.</li>
        <li>Sélectionnez l’option «&nbsp;Répondre&nbsp;».</li>
        <li>Rédigez votre réponse, puis soumettez-la.</li>
      </ul>
      <p>
        Comme les avis, les réponses sont soumises à modération et doivent
        respecter notre <Link href="/review-policy">politique des avis</Link>&nbsp;:
        pas de données personnelles, de propos diffamatoires, haineux ni de
        divulgation d’informations de santé. Restez factuel et courtois.
      </p>

      <h2>3. Signaler ou contester un avis</h2>
      <p>
        Si vous estimez qu’un avis enfreint notre politique (contenu faux,
        diffamatoire, données personnelles, harcèlement), vous pouvez le
        <strong> signaler</strong>&nbsp;:
      </p>
      <ul>
        <li>via le lien de signalement associé à l’avis&nbsp;; ou</li>
        <li>
          par e-mail à{' '}
          <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a> en
          indiquant l’avis concerné et le motif.
        </li>
      </ul>

      <h2>4. Procédure de retrait</h2>
      <p>Après un signalement&nbsp;:</p>
      <ol>
        <li>
          <strong>Accusé de réception</strong>&nbsp;: nous confirmons la
          réception de votre demande.
        </li>
        <li>
          <strong>Examen</strong>&nbsp;: notre équipe évalue l’avis au regard de
          la politique des avis et peut vous demander des précisions.
        </li>
        <li>
          <strong>Décision</strong>&nbsp;: l’avis est maintenu, modifié ou
          retiré. Nous vous informons de l’issue.
        </li>
      </ol>

      <h2>5. Délais indicatifs</h2>
      <p>
        Nous nous efforçons d’accuser réception sous{' '}
        <strong>2 jours ouvrés</strong> et de traiter la demande sous{' '}
        <strong>7 jours ouvrés</strong>. Les cas complexes peuvent nécessiter un
        délai supplémentaire&nbsp;; nous vous en tenons informé. Ces délais sont
        indicatifs.
      </p>

      <h2>6. Contact</h2>
      <p>
        Pour toute question relative au droit de réponse ou à une contestation,
        écrivez à <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a>.
      </p>
    </>
  ),
};

const ar: LegalContent = {
  title: 'حق الرد',
  intro:
    'كل شخص تمّ تقييمه يمكنه الرد على رأي يخصّه والاعتراض عليه عند الحاجة.',
  lastUpdated: '15 يوليوز 2026',
  body: (
    <>
      <p>
        الآراء على صحتي تسير في اتجاهين وهي علنية. ولضمان الإنصاف، يتوفّر لكل
        شخص تمّ تقييمه حقّ الرد وطريق للاعتراض. تصف هذه الصفحة كيفية ممارستهما.
      </p>

      <h2>1. من يمكنه الرد</h2>
      <p>
        <strong>
          كل طرف تمّ تقييمه — طبيبًا كان أو مريضًا — يمكنه الرد على رأي يخصّه.
        </strong>{' '}
        يُربَط الرد بالرأي ويتيح لك تقديم وجهة نظرك بشكل ظاهر وشفّاف.
      </p>

      <h2>2. كيف تقدّم ردًا</h2>
      <ul>
        <li>افتح الرأي المعني من فضائك على صحتي.</li>
        <li>اختر خيار «&nbsp;الرد&nbsp;».</li>
        <li>حرّر ردّك، ثم قدّمه.</li>
      </ul>
      <p>
        مثل الآراء، تخضع الردود للإشراف ويجب أن تحترم{' '}
        <Link href="/review-policy">سياسة الآراء</Link>&nbsp;: بلا بيانات شخصية، ولا
        كلام تشهيري أو يحضّ على الكراهية، ولا إفشاء لمعلومات صحية. ابقَ واقعيًا
        ولبقًا.
      </p>

      <h2>3. التبليغ عن رأي أو الاعتراض عليه</h2>
      <p>
        إذا رأيت أن رأيًا يخالف سياستنا (محتوى كاذب، تشهيري، بيانات شخصية،
        تحرّش)، يمكنك <strong>التبليغ</strong> عنه&nbsp;:
      </p>
      <ul>
        <li>عبر رابط التبليغ المرتبط بالرأي&nbsp;؛ أو</li>
        <li>
          عبر البريد الإلكتروني على{' '}
          <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a> مع
          تحديد الرأي المعني والسبب.
        </li>
      </ul>

      <h2>4. مسطرة السحب</h2>
      <p>بعد التبليغ&nbsp;:</p>
      <ol>
        <li>
          <strong>إشعار بالتوصّل</strong>&nbsp;: نؤكّد توصّلنا بطلبك.
        </li>
        <li>
          <strong>الفحص</strong>&nbsp;: يقيّم فريقنا الرأي على ضوء سياسة الآراء
          ويمكن أن يطلب منك توضيحات.
        </li>
        <li>
          <strong>القرار</strong>&nbsp;: يُبقى على الرأي، أو يُعدَّل، أو يُسحَب.
          ونخبرك بالنتيجة.
        </li>
      </ol>

      <h2>5. آجال إرشادية</h2>
      <p>
        نحرص على الإشعار بالتوصّل داخل <strong>يومَي عمل</strong> وعلى معالجة
        الطلب داخل <strong>7 أيام عمل</strong>. وقد تتطلّب الحالات المعقّدة أجلًا
        إضافيًا&nbsp;؛ ونبقيك على اطّلاع. وهذه الآجال إرشادية.
      </p>

      <h2>6. الاتصال</h2>
      <p>
        لأي سؤال يتعلّق بحق الرد أو باعتراض، راسلنا على{' '}
        <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a>.
      </p>
    </>
  ),
};

const ary: LegalContent = {
  title: 'حق الرد',
  intro: 'كل واحد تنقّط عليه يقدر يجاوب على الرأي لي كيخصّو ويعترض عليه إلا بغا.',
  lastUpdated: '15 يوليوز 2026',
  body: (
    <>
      <p>
        الآراء ف صحتي كتمشي ف الجوج الجهات وهي ظاهرة للجميع. باش يكون كلشي
        عدل، كل واحد تنقّط عليه عندو الحق يجاوب وعندو طريق باش يعترض. هاد
        الصفحة كتشرح كيفاش دير هادشي.
      </p>

      <h2>1. شكون لي يقدر يجاوب</h2>
      <p>
        <strong>
          كل طرف تنقّط عليه — طبيب ولا مريض — يقدر يجاوب على الرأي لي كيخصّو.
        </strong>{' '}
        الجواب كيتربط بالرأي وكيخلّيك تعطي وجهة النظر ديالك بشكل واضح وشفّاف.
      </p>

      <h2>2. كيفاش تصيفط جواب</h2>
      <ul>
        <li>حلّ الرأي لي بغيتي من الفضاء ديالك ف صحتي.</li>
        <li>ختار «&nbsp;جاوب&nbsp;».</li>
        <li>كتب الجواب ديالك، من بعد صيفطو.</li>
      </ul>
      <p>
        بحال الآراء، الجوابات كيتراقبو وخاصهم يحترمو{' '}
        <Link href="/review-policy">سياسة الآراء</Link>&nbsp;: بلا معلومات
        شخصية، بلا كلام كيجرح ولا كيحرّض على الكراهية، وبلا ما تفشي معلومات
        صحية. بقا واقعي وعندك الأدب.
      </p>

      <h2>3. كيفاش تبلّغ على رأي ولا تعترض عليه</h2>
      <p>
        إلا شفتي شي رأي خارج على السياسة ديالنا (كلام ماشي صحيح، كيجرح،
        معلومات شخصية، تحرّش)، تقدر <strong>تبلّغ</strong> عليه&nbsp;:
      </p>
      <ul>
        <li>من رابط التبليغ لي كاين حدا الرأي&nbsp;؛ ولا</li>
        <li>
          بالإيميل على{' '}
          <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a> وقول
          لينا أشمن رأي وعلاش.
        </li>
      </ul>

      <h2>4. كيفاش كنحيّدو رأي</h2>
      <p>من بعد ما تبلّغ&nbsp;:</p>
      <ol>
        <li>
          <strong>كنأكّدو التوصّل</strong>&nbsp;: كنقولو ليك بلي وصلنا الطلب
          ديالك.
        </li>
        <li>
          <strong>الفحص</strong>&nbsp;: الفريق ديالنا كيشوف الرأي على ضو سياسة
          الآراء، ويمكن يطلب منك توضيحات.
        </li>
        <li>
          <strong>القرار</strong>&nbsp;: الرأي يتخلّى، ولا يتبدّل، ولا يتحيّد.
          وكنعلموك بالنتيجة.
        </li>
      </ol>

      <h2>5. الآجال</h2>
      <p>
        كنحاولو نأكّدو التوصّل ف <strong>يومين ديال الخدمة</strong> ونعالجو
        الطلب ف <strong>7 أيام ديال الخدمة</strong>. الحالات الصعيبة يمكن ياخدو
        وقت زيادة&nbsp;؛ وغادي نبقاو نعلموك. هاد الآجال إرشادية.
      </p>

      <h2>6. الاتصال</h2>
      <p>
        إلا عندك شي سؤال على حق الرد ولا على اعتراض، راسلنا على{' '}
        <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a>.
      </p>
    </>
  ),
};

// `en` deliberately serves the French text. These are legal documents
// governing a service under Moroccan law, and a reader relies on a privacy
// policy to exercise a data right — an unreviewed English translation is a
// worse answer than the version that actually governs. Swap in a real `en`
// document once a lawyer has signed one off.
const CONTENT: Record<Locale, LegalContent> = { fr, en: fr, ar, ary };

export async function generateMetadata(
  _props: unknown,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const c = CONTENT[await getLocale()];
  return {
    title: c.title,
    description:
      'Le droit de réponse sur Snaptle : toute personne évaluée (médecin ou patient) peut répondre à un avis la concernant, le signaler ou le contester, avec une procédure de retrait et des délais indicatifs.',
    alternates: { canonical: '/right-of-reply' },
  };
}

export default async function RightOfReplyPage() {
  const c = CONTENT[await getLocale()];
  return (
    <LegalShell title={c.title} intro={c.intro} lastUpdated={c.lastUpdated}>
      {c.body}
    </LegalShell>
  );
}
