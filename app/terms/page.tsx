import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/env';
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
  title: 'Conditions d’utilisation',
  intro: 'Les règles qui encadrent l’utilisation de la plateforme Snaptle.',
  lastUpdated: '15 juillet 2026',
  body: (
    <>
      <p>
        Ces conditions d’utilisation (les «&nbsp;Conditions&nbsp;») régissent
        l’accès et l’utilisation de la plateforme Snaptle (le
        «&nbsp;Service&nbsp;»), accessible via ce site et l’application. En
        utilisant Snaptle, vous acceptez ces Conditions. Si vous ne les acceptez
        pas, veuillez ne pas utiliser le Service.
      </p>

      <h2>1. Qui peut utiliser Snaptle</h2>
      <p>Le Service s’adresse à trois types d’utilisateurs&nbsp;:</p>
      <ul>
        <li>
          <strong>Les patients</strong>, qui recherchent un médecin, consultent
          des profils et réservent des rendez-vous.
        </li>
        <li>
          <strong>Les médecins</strong>, qui présentent leur profil, gèrent
          leurs disponibilités et reçoivent des demandes de rendez-vous.
        </li>
        <li>
          <strong>Les assistant(e)s</strong>, qui aident un médecin à gérer son
          agenda et ses rendez-vous, sous la responsabilité de ce médecin.
        </li>
      </ul>
      <p>
        Vous devez avoir la capacité juridique de contracter et fournir des
        informations exactes lors de la création de votre compte. Les comptes
        médecins peuvent faire l’objet d’une vérification.
      </p>

      <h2>2. Ce qu’est Snaptle (et ce qu’il n’est pas)</h2>
      <p>
        Snaptle est une <strong>marketplace</strong> qui met en relation des
        patients et des médecins. Notre rôle se limite à faciliter la mise en
        relation et la prise de rendez-vous.
      </p>
      <p>
        <strong>
          Snaptle ne fournit aucun conseil, diagnostic ni traitement médical.
        </strong>{' '}
        Les informations disponibles sur la plateforme ne remplacent pas une
        consultation avec un professionnel de santé. En cas d’urgence, contactez
        les services d’urgence compétents.
      </p>

      <h2>3. Rendez-vous entre patient et médecin</h2>
      <p>
        Un rendez-vous pris via Snaptle constitue un engagement{' '}
        <strong>directement entre le patient et le médecin</strong>. Snaptle
        n’est pas partie à la relation de soin. Le médecin reste seul
        responsable de l’acte médical, de sa disponibilité et de la qualité des
        soins prodigués. Le patient est responsable de l’exactitude des
        informations qu’il communique et de sa présence au rendez-vous.
      </p>

      <h2>4. Abonnements et paiements</h2>
      <p>
        Les éventuels abonnements des médecins à Snaptle sont{' '}
        <strong>encaissés hors ligne, en espèces</strong>, dans le cadre d’un
        accord distinct.{' '}
        <strong>Snaptle ne traite aucun paiement en ligne</strong> et n’intervient
        pas dans le règlement des consultations, qui se fait directement entre le
        patient et le médecin selon les modalités propres au cabinet.
      </p>

      <h2>5. Usage acceptable</h2>
      <p>En utilisant Snaptle, vous vous engagez à ne pas&nbsp;:</p>
      <ul>
        <li>publier des informations fausses, trompeuses ou usurpées&nbsp;;</li>
        <li>
          porter atteinte aux droits d’autrui (diffamation, harcèlement, propos
          haineux)&nbsp;;
        </li>
        <li>
          collecter ou détourner les données d’autres utilisateurs&nbsp;;
        </li>
        <li>
          perturber, contourner ou compromettre la sécurité du Service&nbsp;;
        </li>
        <li>utiliser le Service à des fins illégales.</li>
      </ul>

      <h2>6. Avis et contenus publiés</h2>
      <p>
        Les avis publiés sur Snaptle sont soumis à notre{' '}
        <Link href="/review-policy">politique des avis</Link> et à un droit de réponse
        décrit dans notre <Link href="/right-of-reply">page dédiée</Link>. Vous êtes
        responsable des contenus que vous publiez.
      </p>

      <h2>7. Suspension et résiliation du compte</h2>
      <p>
        Vous pouvez cesser d’utiliser le Service à tout moment. Nous pouvons
        suspendre ou résilier un compte en cas de non-respect des présentes
        Conditions, d’activité frauduleuse ou pour protéger les utilisateurs et
        la plateforme. Dans la mesure du possible, un préavis raisonnable est
        donné.
      </p>

      <h2>8. Limitation de responsabilité</h2>
      <p>
        Le Service est fourni «&nbsp;en l’état&nbsp;». Dans les limites permises
        par la loi, Snaptle n’est pas responsable&nbsp;: des actes, décisions ou
        omissions des médecins ou des patients&nbsp;; de la qualité ou du
        résultat des soins&nbsp;; des rendez-vous manqués ou annulés&nbsp;; ni
        des dommages indirects résultant de l’utilisation du Service. Rien dans
        ces Conditions n’exclut une responsabilité qui ne peut être exclue en
        vertu de la loi applicable.
      </p>

      <h2>9. Modifications</h2>
      <p>
        Nous pouvons modifier ces Conditions. En cas de changement important,
        nous vous en informerons par un moyen approprié. La poursuite de
        l’utilisation du Service vaut acceptation des Conditions mises à jour.
      </p>

      <h2>10. Droit applicable</h2>
      <p>
        Ces Conditions sont régies par le <strong>droit marocain</strong>. Tout
        litige relève des tribunaux compétents du Royaume du Maroc, sous réserve
        des dispositions légales impératives.
      </p>

      <h2>11. Contact</h2>
      <p>
        Pour toute question relative à ces Conditions, contactez-nous à{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  ),
};

const ar: LegalContent = {
  title: 'شروط الاستخدام',
  intro: 'القواعد التي تؤطّر استخدام منصة صحتي.',
  lastUpdated: '15 يوليوز 2026',
  body: (
    <>
      <p>
        تحكم شروط الاستخدام هذه («&nbsp;الشروط&nbsp;») الولوج إلى منصة صحتي
        («&nbsp;الخدمة&nbsp;») واستخدامها، المتاحة عبر هذا الموقع والتطبيق.
        باستخدامك لصحتي، فإنك توافق على هذه الشروط. وإذا كنت لا توافق عليها،
        فيُرجى عدم استخدام الخدمة.
      </p>

      <h2>1. من يمكنه استخدام صحتي</h2>
      <p>تتوجّه الخدمة إلى ثلاثة أصناف من المستخدمين&nbsp;:</p>
      <ul>
        <li>
          <strong>المرضى</strong>، الذين يبحثون عن طبيب، ويطّلعون على الملفات،
          ويحجزون المواعيد.
        </li>
        <li>
          <strong>الأطباء</strong>، الذين يعرضون ملفهم، ويدبّرون أوقات توفّرهم،
          ويتوصّلون بطلبات المواعيد.
        </li>
        <li>
          <strong>المساعِدون/المساعِدات</strong>، الذين يساعدون الطبيب في تدبير
          أجندته ومواعيده، تحت مسؤولية هذا الطبيب.
        </li>
      </ul>
      <p>
        يجب أن تتوفر لديك الأهلية القانونية للتعاقد وأن تقدّم معلومات صحيحة عند
        إنشاء حسابك. ويمكن أن تخضع حسابات الأطباء لعملية تحقّق.
      </p>

      <h2>2. ما هي صحتي (وما ليست عليه)</h2>
      <p>
        صحتي هي <strong>منصة وساطة</strong> تربط بين المرضى والأطباء. ويقتصر
        دورنا على تسهيل الربط بينهما وحجز المواعيد.
      </p>
      <p>
        <strong>
          صحتي لا تقدّم أي استشارة أو تشخيص أو علاج طبي.
        </strong>{' '}
        المعلومات المتاحة على المنصة لا تعوّض استشارة مهني صحة. وفي حالة الطوارئ،
        اتصل بمصالح الطوارئ المختصة.
      </p>

      <h2>3. المواعيد بين المريض والطبيب</h2>
      <p>
        يشكّل الموعد المحجوز عبر صحتي التزامًا{' '}
        <strong>مباشرًا بين المريض والطبيب</strong>. صحتي ليست طرفًا في العلاقة
        العلاجية. ويبقى الطبيب وحده مسؤولًا عن العمل الطبي، وعن توفّره، وعن جودة
        العلاجات المقدَّمة. أما المريض فمسؤول عن صحة المعلومات التي يقدّمها وعن
        حضوره في الموعد.
      </p>

      <h2>4. الاشتراكات والأداءات</h2>
      <p>
        الاشتراكات المحتملة للأطباء في صحتي تُحصَّل{' '}
        <strong>خارج المنصة، نقدًا</strong>، في إطار اتفاق مستقل.{' '}
        <strong>صحتي لا تعالج أي أداء عبر الإنترنت</strong> ولا تتدخّل في تسوية
        أثمنة الاستشارات، التي تتم مباشرة بين المريض والطبيب وفق الطرق الخاصة
        بالعيادة.
      </p>

      <h2>5. الاستخدام المقبول</h2>
      <p>باستخدامك لصحتي، تلتزم بألّا&nbsp;:</p>
      <ul>
        <li>تنشر معلومات كاذبة أو مضلّلة أو منتحَلة&nbsp;؛</li>
        <li>
          تمسّ بحقوق الغير (التشهير، التحرّش، خطاب الكراهية)&nbsp;؛
        </li>
        <li>تجمع أو تسيء استعمال بيانات مستخدمين آخرين&nbsp;؛</li>
        <li>
          تعطّل أو تلتفّ على أمن الخدمة أو تعرّضه للخطر&nbsp;؛
        </li>
        <li>تستعمل الخدمة لأغراض غير مشروعة.</li>
      </ul>

      <h2>6. الآراء والمحتويات المنشورة</h2>
      <p>
        تخضع الآراء المنشورة على صحتي إلى{' '}
        <Link href="/review-policy">سياسة الآراء</Link> وإلى حق الرد الموصوف في{' '}
        <Link href="/right-of-reply">صفحتنا المخصصة</Link>. وأنت مسؤول عن المحتويات
        التي تنشرها.
      </p>

      <h2>7. تعليق الحساب وإنهاؤه</h2>
      <p>
        يمكنك التوقف عن استخدام الخدمة في أي وقت. ويمكننا تعليق حساب أو إنهاؤه في
        حالة عدم احترام هذه الشروط، أو نشاط احتيالي، أو لحماية المستخدمين
        والمنصة. وقدر الإمكان، يُمنح إشعار مسبق معقول.
      </p>

      <h2>8. تحديد المسؤولية</h2>
      <p>
        تُقدَّم الخدمة «&nbsp;كما هي&nbsp;». وفي الحدود التي يسمح بها القانون، لا
        تتحمّل صحتي مسؤولية&nbsp;: أفعال أو قرارات أو إغفالات الأطباء أو
        المرضى&nbsp;؛ ولا جودة العلاجات أو نتائجها&nbsp;؛ ولا المواعيد الفائتة أو
        الملغاة&nbsp;؛ ولا الأضرار غير المباشرة الناتجة عن استخدام الخدمة. ولا
        يستثني أي شيء في هذه الشروط مسؤولية لا يمكن استثناؤها بمقتضى القانون
        المطبَّق.
      </p>

      <h2>9. التعديلات</h2>
      <p>
        يمكننا تعديل هذه الشروط. وفي حالة تغيير مهم، سنُخبرك بذلك بوسيلة مناسبة.
        ويُعدّ استمرارك في استخدام الخدمة قبولًا للشروط المحدَّثة.
      </p>

      <h2>10. القانون المطبَّق</h2>
      <p>
        تخضع هذه الشروط للقانون <strong>المغربي</strong>. وكل نزاع يعود إلى
        المحاكم المختصة بالمملكة المغربية، مع مراعاة الأحكام القانونية الآمرة.
      </p>

      <h2>11. الاتصال</h2>
      <p>
        لأي سؤال يتعلّق بهذه الشروط، راسلنا على{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  ),
};

const ary: LegalContent = {
  title: 'شروط الاستعمال',
  intro: 'القواعد لي كتأطّر استعمال منصة صحتي.',
  lastUpdated: '15 يوليوز 2026',
  body: (
    <>
      <p>
        هاد الشروط ديال الاستعمال («&nbsp;الشروط&nbsp;») كتحكم الدخول لمنصة
        صحتي («&nbsp;الخدمة&nbsp;») والاستعمال ديالها، من هاد الموقع ومن
        التطبيق. ملي كتستعمل صحتي، راك موافق على هاد الشروط. وإلا ماكنتيش موافق،
        عافاك ماتستعملش الخدمة.
      </p>

      <h2>1. شكون لي يقدر يستعمل صحتي</h2>
      <p>الخدمة موجّهة لتلات أنواع ديال المستعملين&nbsp;:</p>
      <ul>
        <li>
          <strong>المرضى</strong>، لي كيقلّبو على طبيب، كيشوفو الملفات،
          وكيحجزو المواعيد.
        </li>
        <li>
          <strong>الأطباء</strong>، لي كيعرضو الملف ديالهم، كيدبّرو الأوقات لي
          فيهم متوفّرين، وكيتوصلو بطلبات المواعيد.
        </li>
        <li>
          <strong>المساعدين/المساعدات</strong>، لي كيعاونو الطبيب ف تدبير
          الأجندة والمواعيد ديالو، تحت المسؤولية ديال هاد الطبيب.
        </li>
      </ul>
      <p>
        خاصك تكون عندك الأهلية القانونية باش تتعاقد وتعطي معلومات صحيحة ملي
        كتصاوب الحساب ديالك. وحسابات الأطباء يمكن يدوزو من عملية ديال التحقّق.
      </p>

      <h2>2. شنو هي صحتي (وشنو ماشي هي)</h2>
      <p>
        صحتي هي <strong>منصة ديال الوساطة</strong> كتربط بين المرضى والأطباء.
        الدور ديالنا هو غير نسهّلو الربط بيناتهم وحجز المواعيد.
      </p>
      <p>
        <strong>صحتي ما كتعطي حتى استشارة ولا تشخيص ولا علاج طبي.</strong>{' '}
        المعلومات لي كاينين ف المنصة ما كيعوضوش استشارة عند مهني ديال الصحة.
        وإلا كانت شي حالة مستعجلة، عيّط لمصالح المستعجلات.
      </p>

      <h2>3. المواعيد بين المريض والطبيب</h2>
      <p>
        الموعد لي تحجز من صحتي هو التزام{' '}
        <strong>مباشر بين المريض والطبيب</strong>. صحتي ماشي طرف ف العلاقة
        العلاجية. الطبيب بوحدو هو المسؤول على العمل الطبي، وعلى واش هو متوفّر،
        وعلى جودة العلاج. والمريض مسؤول على صحة المعلومات لي كيعطي وعلى الحضور
        ديالو ف الموعد.
      </p>

      <h2>4. الاشتراكات والخلاص</h2>
      <p>
        الاشتراكات ديال الأطباء ف صحتي كيتخلّصو{' '}
        <strong>برّا المنصة، نقدًا</strong>، ف إطار اتفاق مستقل.{' '}
        <strong>صحتي ما كتعالج حتى خلاص عبر الإنترنت</strong> وما كتدخّلش ف
        خلاص ثمن الكشف، لي كيتم نيشان بين المريض والطبيب حسب الطريقة ديال
        الكابيني.
      </p>

      <h2>5. الاستعمال المقبول</h2>
      <p>ملي كتستعمل صحتي، كتلتزم بلي ما&nbsp;:</p>
      <ul>
        <li>تنشرش معلومات كاذبة ولا مضلّلة ولا منتحلة&nbsp;؛</li>
        <li>تمسّش بحقوق الناس (التشهير، التحرّش، خطاب الكراهية)&nbsp;؛</li>
        <li>تجمعش ولا تسيء استعمال بيانات ديال مستعملين آخرين&nbsp;؛</li>
        <li>تعطّلش ولا تدور على أمن الخدمة&nbsp;؛</li>
        <li>تستعملش الخدمة ف أغراض ماشي قانونية.</li>
      </ul>

      <h2>6. الآراء والمحتوى المنشور</h2>
      <p>
        الآراء المنشورة ف صحتي كتخضع ل{' '}
        <Link href="/review-policy">سياسة الآراء</Link> ولحق الرد لي موصوف ف{' '}
        <Link href="/right-of-reply">الصفحة المخصّصة</Link>. ونتا مسؤول على
        المحتوى لي كتنشر.
      </p>

      <h2>7. توقيف الحساب ولا سدّو</h2>
      <p>
        تقدر توقف استعمال الخدمة فأي وقت. وحنا نقدرو نوقفو ولا نسدّو حساب إلا
        ما تحترموش هاد الشروط، ولا كان نشاط ديال النصب، ولا باش نحميو
        المستعملين والمنصة. وقد ما نقدرو، كنعطيو إشعار قبل.
      </p>

      <h2>8. حدود المسؤولية</h2>
      <p>
        الخدمة كتقدّم «&nbsp;كيما هي&nbsp;». وف الحدود لي كيسمح بيهم القانون،
        صحتي ما كتحملش المسؤولية على&nbsp;: التصرّفات ولا القرارات ديال الأطباء
        ولا المرضى&nbsp;؛ ولا جودة العلاج ولا النتائج ديالو&nbsp;؛ ولا المواعيد
        لي تفوّتو ولا تلغاو&nbsp;؛ ولا الأضرار غير المباشرة لي كتجي من استعمال
        الخدمة. وحتى حاجة ف هاد الشروط ما كتستثنيش المسؤولية لي ما يمكنش
        تستثنى بالقانون المطبّق.
      </p>

      <h2>9. التعديلات</h2>
      <p>
        نقدرو نبدّلو هاد الشروط. وإلا كان تغيير مهم، غادي نعلموك بطريقة مناسبة.
        وإلا بقيتي كتستعمل الخدمة، هادشي كيعني بلي قبلتي الشروط الجديدة.
      </p>

      <h2>10. القانون المطبّق</h2>
      <p>
        هاد الشروط كتخضع للقانون <strong>المغربي</strong>. وكل نزاع كيرجع
        للمحاكم المختصة فالمملكة المغربية، مع مراعاة المقتضيات القانونية
        الآمرة.
      </p>

      <h2>11. الاتصال</h2>
      <p>
        إلا عندك شي سؤال على هاد الشروط، راسلنا على{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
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
      'Les conditions d’utilisation de Snaptle : qui peut utiliser la plateforme, la nature de la marketplace, l’absence de conseil médical, les paiements hors ligne, l’usage acceptable et le droit applicable.',
    alternates: { canonical: '/terms' },
  };
}

export default async function TermsPage() {
  const c = CONTENT[await getLocale()];
  return (
    <LegalShell title={c.title} intro={c.intro} lastUpdated={c.lastUpdated}>
      {c.body}
    </LegalShell>
  );
}
