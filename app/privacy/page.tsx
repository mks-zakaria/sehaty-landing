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
  title: 'Politique de confidentialité',
  intro:
    'Comment Sehaty collecte, utilise et protège vos données personnelles.',
  lastUpdated: '15 juillet 2026',
  body: (
    <>
      <p>
        Sehaty accorde une grande importance à la protection de votre vie
        privée. Cette politique décrit les données que nous traitons et vos
        droits. Elle s’inscrit dans l’esprit de la{' '}
        <strong>loi n° 09-08</strong> relative à la protection des personnes
        physiques à l’égard du traitement des données à caractère personnel et
        des principes de la{' '}
        <strong>
          Commission Nationale de contrôle de la protection des Données à
          caractère Personnel (CNDP)
        </strong>
        .
      </p>

      <h2>1. Responsable du traitement</h2>
      <p>
        Le responsable du traitement des données est Sehaty. Pour toute question
        relative à vos données, contactez-nous à{' '}
        <a href="mailto:privacy@sehaty.ma">privacy@sehaty.ma</a>.
      </p>

      <h2>2. Données que nous collectons</h2>
      <p>Selon votre usage de la plateforme, nous pouvons traiter&nbsp;:</p>
      <ul>
        <li>
          <strong>Données d’identité</strong>&nbsp;: nom, prénom, et pour les
          médecins les informations de profil professionnel (spécialité, ville,
          langues, présentation).
        </li>
        <li>
          <strong>Données de contact</strong>&nbsp;: numéro de téléphone
          (utilisé pour la connexion et l’authentification), et le cas échéant
          adresse e-mail.
        </li>
        <li>
          <strong>Données de rendez-vous</strong>&nbsp;: médecin choisi, date et
          heure, statut du rendez-vous.
        </li>
        <li>
          <strong>Données de santé (données sensibles)</strong>&nbsp;: éléments
          cliniques liés à un rendez-vous ou à une prescription saisis par le
          médecin dans le cadre du soin.
        </li>
        <li>
          <strong>Avis</strong>&nbsp;: la note et le commentaire que vous
          publiez après un rendez-vous.
        </li>
        <li>
          <strong>Données techniques</strong>&nbsp;: informations strictement
          nécessaires au fonctionnement et à la sécurité du Service (par exemple
          journaux de connexion).
        </li>
      </ul>

      <h2>3. Finalités du traitement</h2>
      <p>Nous utilisons vos données pour&nbsp;:</p>
      <ul>
        <li>créer et gérer votre compte, et vous authentifier par code (OTP) envoyé par téléphone&nbsp;;</li>
        <li>permettre la recherche de médecins et la prise de rendez-vous&nbsp;;</li>
        <li>permettre au médecin d’assurer le suivi et, le cas échéant, d’établir des prescriptions&nbsp;;</li>
        <li>publier et modérer les avis&nbsp;;</li>
        <li>vous envoyer des notifications utiles (rappels, confirmations)&nbsp;;</li>
        <li>assurer la sécurité, prévenir les fraudes et respecter nos obligations légales.</li>
      </ul>

      <h2>4. Base légale et consentement</h2>
      <p>
        Le traitement repose selon les cas sur&nbsp;: votre{' '}
        <strong>consentement</strong> (notamment pour les données de santé, qui
        sont des données sensibles), l’<strong>exécution du service</strong> que
        vous demandez (prise de rendez-vous), et le respect de nos{' '}
        <strong>obligations légales</strong>. Lorsque la loi l’exige, le
        traitement de données sensibles fait l’objet des formalités requises
        auprès de la CNDP. Vous pouvez retirer votre consentement à tout moment,
        sans que cela n’affecte la licéité des traitements déjà effectués.
      </p>

      <h2>5. Caractère sensible des données de santé</h2>
      <p>
        Les données de santé bénéficient d’une protection renforcée. Leur accès
        est limité aux personnes qui en ont besoin dans le cadre du soin
        (principalement le médecin concerné et, sous sa responsabilité, son
        assistant(e)). Sehaty ne vend jamais vos données et ne les utilise pas à
        des fins publicitaires.
      </p>

      <h2>6. Partage des données</h2>
      <p>
        Vos données ne sont partagées qu’avec&nbsp;: le médecin concerné par
        votre rendez-vous, les prestataires techniques qui nous aident à opérer
        le Service (hébergement, envoi de SMS) dans la stricte limite de leur
        mission, et les autorités lorsque la loi l’impose. Nous exigeons de nos
        prestataires des garanties de confidentialité et de sécurité.
      </p>

      <h2>7. Durée de conservation</h2>
      <p>
        Nous conservons vos données aussi longtemps que votre compte est actif
        et que cela est nécessaire aux finalités décrites, puis pendant les
        durées de conservation exigées par la loi (notamment pour les données
        liées à des obligations légales). Au-delà, les données sont supprimées ou
        anonymisées.
      </p>

      <h2>8. Sécurité</h2>
      <p>
        Nous mettons en œuvre des mesures techniques et organisationnelles
        appropriées pour protéger vos données&nbsp;: contrôle des accès,
        chiffrement des échanges, authentification par code à usage unique et
        journalisation. Aucun système n’étant infaillible, nous vous invitons à
        protéger vos identifiants.
      </p>

      <h2>9. Vos droits</h2>
      <p>
        Conformément à la loi 09-08, vous disposez des droits suivants sur vos
        données&nbsp;:
      </p>
      <ul>
        <li>
          <strong>Droit d’accès</strong>&nbsp;: savoir quelles données vous
          concernant sont traitées.
        </li>
        <li>
          <strong>Droit de rectification</strong>&nbsp;: corriger des données
          inexactes ou incomplètes.
        </li>
        <li>
          <strong>Droit de suppression (effacement)</strong>&nbsp;: demander la
          suppression de vos données, sous réserve de nos obligations légales de
          conservation.
        </li>
        <li>
          <strong>Droit d’opposition</strong>&nbsp;: vous opposer, pour un motif
          légitime, à un traitement de vos données.
        </li>
      </ul>

      <h2>10. Comment exercer vos droits</h2>
      <p>
        Pour exercer ces droits, écrivez-nous à{' '}
        <a href="mailto:privacy@sehaty.ma">privacy@sehaty.ma</a> en précisant
        votre demande. Nous pourrons vous demander un justificatif d’identité
        afin de protéger votre compte, et nous répondons dans les délais prévus
        par la loi. Vous pouvez également saisir la <strong>CNDP</strong> si vous
        estimez que vos droits ne sont pas respectés.
      </p>

      <h2>11. Modifications</h2>
      <p>
        Cette politique peut évoluer. En cas de changement important, nous vous
        en informerons par un moyen approprié.
      </p>

      <h2>12. Contact</h2>
      <p>
        Pour toute question relative à vos données personnelles, contactez-nous
        à <a href="mailto:privacy@sehaty.ma">privacy@sehaty.ma</a>.
      </p>
    </>
  ),
};

const ar: LegalContent = {
  title: 'سياسة الخصوصية',
  intro: 'كيف تجمع صحتي بياناتك الشخصية وتستعملها وتحميها.',
  lastUpdated: '15 يوليوز 2026',
  body: (
    <>
      <p>
        تولي صحتي أهمية كبيرة لحماية خصوصيتك. تصف هذه السياسة البيانات التي
        نعالجها وحقوقك. وهي تندرج في روح{' '}
        <strong>القانون رقم 09-08</strong> المتعلّق بحماية الأشخاص الذاتيين تجاه
        معالجة المعطيات ذات الطابع الشخصي، ومبادئ{' '}
        <strong>
          اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP)
        </strong>
        .
      </p>

      <h2>1. المسؤول عن المعالجة</h2>
      <p>
        المسؤول عن معالجة البيانات هو صحتي. لأي سؤال يتعلّق ببياناتك، راسلنا على{' '}
        <a href="mailto:privacy@sehaty.ma">privacy@sehaty.ma</a>.
      </p>

      <h2>2. البيانات التي نجمعها</h2>
      <p>حسب استعمالك للمنصة، يمكن أن نعالج&nbsp;:</p>
      <ul>
        <li>
          <strong>بيانات الهوية</strong>&nbsp;: الاسم الشخصي والعائلي،
          وبالنسبة للأطباء معلومات الملف المهني (التخصص، المدينة، اللغات،
          التعريف).
        </li>
        <li>
          <strong>بيانات الاتصال</strong>&nbsp;: رقم الهاتف (المستعمل للاتصال
          والمصادقة)، وعند الاقتضاء البريد الإلكتروني.
        </li>
        <li>
          <strong>بيانات المواعيد</strong>&nbsp;: الطبيب المختار، التاريخ
          والوقت، وحالة الموعد.
        </li>
        <li>
          <strong>البيانات الصحية (بيانات حساسة)</strong>&nbsp;: العناصر
          السريرية المرتبطة بموعد أو بوصفة طبية يُدخلها الطبيب في إطار العلاج.
        </li>
        <li>
          <strong>الآراء</strong>&nbsp;: النقطة والتعليق اللذان تنشرهما بعد
          موعد.
        </li>
        <li>
          <strong>البيانات التقنية</strong>&nbsp;: معلومات ضرورية بشكل صارم
          لاشتغال الخدمة وأمنها (مثل سجلّات الاتصال).
        </li>
      </ul>

      <h2>3. غايات المعالجة</h2>
      <p>نستعمل بياناتك من أجل&nbsp;:</p>
      <ul>
        <li>إنشاء وتدبير حسابك، ومصادقتك عبر رمز (OTP) يُرسَل بالهاتف&nbsp;؛</li>
        <li>إتاحة البحث عن الأطباء وحجز المواعيد&nbsp;؛</li>
        <li>تمكين الطبيب من ضمان التتبّع، وعند الاقتضاء، تحرير الوصفات&nbsp;؛</li>
        <li>نشر الآراء والإشراف عليها&nbsp;؛</li>
        <li>إرسال إشعارات مفيدة إليك (تذكيرات، تأكيدات)&nbsp;؛</li>
        <li>ضمان الأمن، والوقاية من الاحتيال، واحترام التزاماتنا القانونية.</li>
      </ul>

      <h2>4. الأساس القانوني والموافقة</h2>
      <p>
        تستند المعالجة حسب الحالات إلى&nbsp;: <strong>موافقتك</strong> (خاصة
        بالنسبة للبيانات الصحية، وهي بيانات حساسة)، و<strong>تنفيذ الخدمة</strong>{' '}
        التي تطلبها (حجز موعد)، واحترام <strong>التزاماتنا القانونية</strong>.
        وعندما يقتضي القانون ذلك، تخضع معالجة البيانات الحساسة للإجراءات المطلوبة
        لدى اللجنة الوطنية (CNDP). ويمكنك سحب موافقتك في أي وقت، دون أن يؤثّر ذلك
        على مشروعية المعالجات التي تمت من قبل.
      </p>

      <h2>5. الطابع الحساس للبيانات الصحية</h2>
      <p>
        تستفيد البيانات الصحية من حماية معزّزة. ويقتصر الولوج إليها على الأشخاص
        الذين يحتاجونها في إطار العلاج (أساسًا الطبيب المعني، وتحت مسؤوليته،
        مساعِده/مساعِدته). صحتي لا تبيع أبدًا بياناتك ولا تستعملها لأغراض
        إشهارية.
      </p>

      <h2>6. تقاسم البيانات</h2>
      <p>
        لا تُتقاسم بياناتك إلا مع&nbsp;: الطبيب المعني بموعدك، والمزوّدين
        التقنيين الذين يساعدوننا في تشغيل الخدمة (الاستضافة، إرسال الرسائل
        القصيرة) في الحدود الصارمة لمهمتهم، والسلطات عندما يفرض القانون ذلك.
        ونفرض على مزوّدينا ضمانات السرية والأمن.
      </p>

      <h2>7. مدة الاحتفاظ</h2>
      <p>
        نحتفظ ببياناتك ما دام حسابك نشطًا وما دام ذلك ضروريًا للغايات الموصوفة،
        ثم خلال مدد الاحتفاظ التي يقتضيها القانون (خاصة بالنسبة للبيانات المرتبطة
        بالتزامات قانونية). وبعد ذلك، تُحذف البيانات أو تُجعل مجهولة الهوية.
      </p>

      <h2>8. الأمن</h2>
      <p>
        نضع تدابير تقنية وتنظيمية مناسبة لحماية بياناتك&nbsp;: مراقبة الولوج،
        وتشفير التبادلات، والمصادقة برمز لمرة واحدة، والتسجيل. وبما أنه لا يوجد
        نظام معصوم من الخطأ، ندعوك إلى حماية معرّفاتك.
      </p>

      <h2>9. حقوقك</h2>
      <p>
        وفقًا للقانون 09-08، تتوفر لديك الحقوق التالية على بياناتك&nbsp;:
      </p>
      <ul>
        <li>
          <strong>حق الولوج</strong>&nbsp;: معرفة البيانات التي تخصّك والمعالَجة.
        </li>
        <li>
          <strong>حق التصحيح</strong>&nbsp;: تصحيح بيانات غير دقيقة أو ناقصة.
        </li>
        <li>
          <strong>حق الحذف (المحو)</strong>&nbsp;: طلب حذف بياناتك، مع مراعاة
          التزاماتنا القانونية بالاحتفاظ.
        </li>
        <li>
          <strong>حق الاعتراض</strong>&nbsp;: الاعتراض، لسبب مشروع، على معالجة
          بياناتك.
        </li>
      </ul>

      <h2>10. كيف تمارس حقوقك</h2>
      <p>
        لممارسة هذه الحقوق، راسلنا على{' '}
        <a href="mailto:privacy@sehaty.ma">privacy@sehaty.ma</a> مع توضيح طلبك.
        وقد نطلب منك ما يثبت هويتك من أجل حماية حسابك، ونجيب في الآجال التي ينصّ
        عليها القانون. ويمكنك أيضًا اللجوء إلى <strong>اللجنة الوطنية (CNDP)</strong>{' '}
        إذا رأيت أن حقوقك غير محترمة.
      </p>

      <h2>11. التعديلات</h2>
      <p>
        يمكن أن تتطوّر هذه السياسة. وفي حالة تغيير مهم، سنُخبرك بذلك بوسيلة
        مناسبة.
      </p>

      <h2>12. الاتصال</h2>
      <p>
        لأي سؤال يتعلّق ببياناتك الشخصية، راسلنا على{' '}
        <a href="mailto:privacy@sehaty.ma">privacy@sehaty.ma</a>.
      </p>
    </>
  ),
};

const ary: LegalContent = {
  title: 'سياسة الخصوصية',
  intro: 'كيفاش صحتي كتجمع البيانات الشخصية ديالك وكتستعملها وكتحميها.',
  lastUpdated: '15 يوليوز 2026',
  body: ar.body,
};

const CONTENT: Record<Locale, LegalContent> = { fr, ar, ary };

export async function generateMetadata(
  _props: unknown,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const c = CONTENT[await getLocale()];
  return {
    title: c.title,
    description:
      'La politique de confidentialité de Sehaty, conforme à l’esprit de la loi 09-08 relative à la protection des données personnelles et aux principes de la CNDP : données collectées, finalités, base légale, durée de conservation, sécurité et droits des personnes.',
    alternates: { canonical: '/privacy' },
  };
}

export default async function PrivacyPage() {
  const c = CONTENT[await getLocale()];
  return (
    <LegalShell title={c.title} intro={c.intro} lastUpdated={c.lastUpdated}>
      {c.body}
    </LegalShell>
  );
}
