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
  title: 'Politique des avis',
  intro:
    'Les règles qui garantissent des avis authentiques, utiles et respectueux.',
  lastUpdated: '15 juillet 2026',
  body: (
    <>
      <p>
        Snaptle propose un système d’avis à double sens&nbsp;: après un
        rendez-vous, le patient peut évaluer le médecin et le médecin peut
        évaluer le patient. Cette politique explique comment ces avis
        fonctionnent et ce qui est autorisé.
      </p>

      <h2>1. Avis réservés aux rendez-vous honorés</h2>
      <p>
        Un avis ne peut être laissé qu’<strong>après un rendez-vous effectivement
        honoré</strong> (statut «&nbsp;terminé&nbsp;»). Cette règle garantit que
        chaque avis provient d’une interaction réelle entre les deux parties.
        Les avis non rattachés à un rendez-vous ne sont pas possibles.
      </p>

      <h2>2. Un seul avis par rendez-vous</h2>
      <p>
        Chaque partie peut laisser <strong>un seul avis par rendez-vous</strong>.
        Cela évite les évaluations répétées et préserve l’équilibre des notes.
        Un rendez-vous ultérieur avec la même personne ouvre la possibilité d’un
        nouvel avis.
      </p>

      <h2>3. Modération avant publication</h2>
      <p>
        Les avis sont <strong>modérés avant leur publication</strong>. Nous
        vérifions leur conformité à cette politique. Un avis conforme est publié,
        un avis non conforme peut être refusé ou renvoyé pour correction. La
        modération porte sur le respect des règles, non sur le caractère positif
        ou négatif de l’avis&nbsp;: un avis critique mais respectueux et honnête
        est le bienvenu.
      </p>

      <h2>4. Contenus interdits</h2>
      <p>Un avis ne doit pas contenir&nbsp;:</p>
      <ul>
        <li>
          des <strong>affirmations sur un résultat médical présentées comme des
          faits</strong> (diagnostic, guérison, faute médicale)&nbsp;; partagez
          votre ressenti, pas un jugement clinique&nbsp;;
        </li>
        <li>
          des propos <strong>diffamatoires</strong>, mensongers ou injurieux&nbsp;;
        </li>
        <li>
          des <strong>données personnelles</strong> (numéros, adresses, détails
          permettant d’identifier un tiers, informations de santé
          sensibles)&nbsp;;
        </li>
        <li>
          des propos <strong>haineux, discriminatoires ou de harcèlement</strong>&nbsp;;
        </li>
        <li>du contenu publicitaire, du spam ou hors sujet.</li>
      </ul>
      <p>
        Concentrez-vous sur votre expérience&nbsp;: ponctualité, accueil, clarté
        des explications, temps d’attente, respect.
      </p>

      <h2>5. Signalement et retrait</h2>
      <p>
        Tout avis publié peut être <strong>signalé</strong> s’il enfreint cette
        politique, via le lien de signalement associé à l’avis ou par e-mail à{' '}
        <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a>. Nous
        examinons chaque signalement et pouvons retirer un avis non conforme.
        Nous nous efforçons de traiter les signalements dans un{' '}
        <strong>délai de quelques jours ouvrés</strong>.
      </p>

      <h2>6. Droit de réponse</h2>
      <p>
        La personne visée par un avis dispose d’un droit de réponse. Consultez
        notre page <Link href="/right-of-reply">Droit de réponse</Link> pour savoir
        comment répondre ou contester un avis.
      </p>

      <h2>7. Contact</h2>
      <p>
        Pour toute question sur cette politique, écrivez à{' '}
        <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a>.
      </p>
    </>
  ),
};

const ar: LegalContent = {
  title: 'سياسة الآراء',
  intro: 'القواعد التي تضمن آراء أصيلة، ومفيدة، ومحترمة.',
  lastUpdated: '15 يوليوز 2026',
  body: (
    <>
      <p>
        تقترح صحتي نظام آراء في اتجاهين&nbsp;: بعد الموعد، يمكن للمريض أن يقيّم
        الطبيب ويمكن للطبيب أن يقيّم المريض. تشرح هذه السياسة كيف تشتغل هذه
        الآراء وما هو المسموح به.
      </p>

      <h2>1. الآراء مقتصرة على المواعيد المُحترَمة</h2>
      <p>
        لا يمكن ترك رأي إلا <strong>بعد موعد تمّ احترامه فعلًا</strong> (حالة
        «&nbsp;منتهٍ&nbsp;»). تضمن هذه القاعدة أن كل رأي ناتج عن تفاعل حقيقي بين
        الطرفين. أما الآراء غير المرتبطة بموعد فغير ممكنة.
      </p>

      <h2>2. رأي واحد لكل موعد</h2>
      <p>
        يمكن لكل طرف أن يترك <strong>رأيًا واحدًا لكل موعد</strong>. وهذا يتفادى
        التقييمات المتكرّرة ويحافظ على توازن النقط. ويفتح موعد لاحق مع نفس الشخص
        إمكانية رأي جديد.
      </p>

      <h2>3. الإشراف قبل النشر</h2>
      <p>
        تخضع الآراء <strong>للإشراف قبل نشرها</strong>. نتحقق من مطابقتها لهذه
        السياسة. فالرأي المطابق يُنشر، والرأي غير المطابق يمكن أن يُرفض أو يُعاد
        للتصحيح. ويهمّ الإشراف احترام القواعد، لا الطابع الإيجابي أو السلبي
        للرأي&nbsp;: فالرأي النقدي لكن المحترم والصادق مرحّب به.
      </p>

      <h2>4. المحتويات الممنوعة</h2>
      <p>يجب ألّا يتضمّن الرأي&nbsp;:</p>
      <ul>
        <li>
          <strong>تأكيدات حول نتيجة طبية مقدَّمة كحقائق</strong> (تشخيص، شفاء،
          خطأ طبي)&nbsp;؛ شارك إحساسك، لا حكمًا سريريًا&nbsp;؛
        </li>
        <li>
          كلام <strong>تشهيري</strong>، أو كاذب، أو مهين&nbsp;؛
        </li>
        <li>
          <strong>بيانات شخصية</strong> (أرقام، عناوين، تفاصيل تسمح بالتعرّف على
          الغير، معلومات صحية حساسة)&nbsp;؛
        </li>
        <li>
          كلام <strong>يحضّ على الكراهية، أو تمييزي، أو تحرّشي</strong>&nbsp;؛
        </li>
        <li>محتوى إشهاري، أو سبام، أو خارج الموضوع.</li>
      </ul>
      <p>
        ركّز على تجربتك&nbsp;: احترام المواعيد، الاستقبال، وضوح الشروحات، مدة
        الانتظار، الاحترام.
      </p>

      <h2>5. التبليغ والسحب</h2>
      <p>
        يمكن <strong>التبليغ</strong> عن أي رأي منشور إذا خالف هذه السياسة، عبر
        رابط التبليغ المرتبط بالرأي أو عبر البريد الإلكتروني على{' '}
        <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a>. نفحص كل
        تبليغ ويمكننا سحب رأي غير مطابق. ونحرص على معالجة التبليغات في{' '}
        <strong>أجل بضعة أيام عمل</strong>.
      </p>

      <h2>6. حق الرد</h2>
      <p>
        للشخص المعني برأي حقّ الرد. راجع صفحتنا{' '}
        <Link href="/right-of-reply">حق الرد</Link> لمعرفة كيف تردّ على رأي أو تعترض
        عليه.
      </p>

      <h2>7. الاتصال</h2>
      <p>
        لأي سؤال حول هذه السياسة، راسلنا على{' '}
        <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a>.
      </p>
    </>
  ),
};

const ary: LegalContent = {
  title: 'سياسة الآراء',
  intro: 'القواعد لي كتضمن آراء حقيقية، مفيدة، وفيها الاحترام.',
  lastUpdated: '15 يوليوز 2026',
  body: (
    <>
      <p>
        صحتي عندها نظام ديال الآراء ف الجوج الجهات&nbsp;: من بعد الموعد، المريض
        يقدر ينقّط الطبيب والطبيب يقدر ينقّط المريض. هاد الصفحة كتشرح كيفاش
        كيخدمو هاد الآراء وشنو مسموح.
      </p>

      <h2>1. الآراء غير على المواعيد لي تدارو</h2>
      <p>
        ما تقدرش تخلّي رأي غير <strong>من بعد موعد لي تدار بصح</strong> (حالة
        «&nbsp;سالا&nbsp;»). هاد القاعدة كتضمن بلي كل رأي خارج من تعامل حقيقي
        بين الجوج. الآراء لي ماشي مربوطة بموعد ما كايناش.
      </p>

      <h2>2. رأي واحد ف كل موعد</h2>
      <p>
        كل طرف يقدر يخلّي <strong>رأي واحد ف كل موعد</strong>. هادشي كيمنع
        التنقيط المعاود وكيخلّي النقط متوازنة. وإلا كان موعد آخر مع نفس الشخص،
        كيتحلّ المجال لرأي جديد.
      </p>

      <h2>3. المراقبة قبل النشر</h2>
      <p>
        الآراء <strong>كيتراقبو قبل ما يتنشرو</strong>. كنشوفو واش موافقين
        لهاد السياسة. الرأي لي موافق كيتنشر، واللي ماشي موافق يمكن يترفض ولا
        يترجّع ليك باش تصلّحو. المراقبة كتهمّها القواعد، ماشي واش الرأي مزيان
        ولا خايب&nbsp;: الرأي فيه نقد ولكن فيه الاحترام والصدق مرحبا بيه.
      </p>

      <h2>4. شنو ممنوع</h2>
      <p>الرأي خاصو مايكونش فيه&nbsp;:</p>
      <ul>
        <li>
          <strong>كلام على نتيجة طبية مقدّم بحال الحقيقة</strong> (تشخيص، شفا،
          غلطة طبية)&nbsp;؛ شارك الإحساس ديالك، ماشي حكم طبي&nbsp;؛
        </li>
        <li>
          كلام <strong>كيجرح</strong>، ولا ماشي صحيح، ولا فيه الحكرة&nbsp;؛
        </li>
        <li>
          <strong>معلومات شخصية</strong> (نمرات، عناوين، تفاصيل كيتعرف بيهم
          الناس، معلومات صحية حسّاسة)&nbsp;؛
        </li>
        <li>
          كلام <strong>كيحرّض على الكراهية، ولا فيه التمييز، ولا التحرّش</strong>&nbsp;؛
        </li>
        <li>إشهار، ولا سبام، ولا كلام خارج على الموضوع.</li>
      </ul>
      <p>
        ركّز على التجربة ديالك&nbsp;: واش احترم الوقت، الاستقبال، واش شرح ليك
        مزيان، شحال تسنّيتي، والاحترام.
      </p>

      <h2>5. التبليغ والحيّاد</h2>
      <p>
        تقدر <strong>تبلّغ</strong> على أي رأي منشور إلا خرج على هاد السياسة، من
        رابط التبليغ لي حدا الرأي ولا بالإيميل على{' '}
        <a href={`mailto:${MODERATION_EMAIL}`}>{MODERATION_EMAIL}</a>. كنشوفو
        كل تبليغ وكنقدرو نحيّدو رأي ماشي موافق. وكنحاولو نعالجو التبليغات ف{' '}
        <strong>شي أيام ديال الخدمة</strong>.
      </p>

      <h2>6. حق الرد</h2>
      <p>
        الشخص لي معني برأي عندو الحق يجاوب. شوف الصفحة ديالنا{' '}
        <Link href="/right-of-reply">حق الرد</Link> باش تعرف كيفاش تجاوب على
        رأي ولا تعترض عليه.
      </p>

      <h2>7. الاتصال</h2>
      <p>
        إلا عندك شي سؤال على هاد السياسة، راسلنا على{' '}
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
      'La politique des avis de Snaptle : avis réservés aux rendez-vous honorés, un avis par rendez-vous, modération avant publication, contenus interdits et procédure de signalement.',
    alternates: { canonical: '/review-policy' },
  };
}

export default async function ReviewPolicyPage() {
  const c = CONTENT[await getLocale()];
  return (
    <LegalShell title={c.title} intro={c.intro} lastUpdated={c.lastUpdated}>
      {c.body}
    </LegalShell>
  );
}
