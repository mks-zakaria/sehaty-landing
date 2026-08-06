import type { Metadata, ResolvingMetadata } from 'next';
import { CONTACT_EMAIL, PRIVACY_EMAIL } from '@/lib/env';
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
    'Comment Snaptle collecte, utilise et protège vos données personnelles.',
  lastUpdated: '15 juillet 2026',
  body: (
    <>
      <p>
        Snaptle accorde une grande importance à la protection de votre vie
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
        Le responsable du traitement des données est <strong>Agrogo SARL</strong>,
        société éditrice de Snaptle. Pour toute question
        relative à vos données, contactez-nous à{' '}
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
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

      <h2 id="fiches-importees">4 bis. Fiches de médecins publiées sans inscription</h2>
      <p>
        Une partie des fiches professionnelles publiées sur Snaptle a été
        constituée à partir d’<strong>annuaires professionnels publics</strong>{' '}
        (pages jaunes et annuaires médicaux en ligne), avant tout contact avec
        le médecin concerné. Ces fiches sont signalées comme{' '}
        <strong>non revendiquées</strong> et ne contiennent que des données
        professionnelles déjà publiques&nbsp;: nom, spécialité, adresse du
        cabinet et numéro de téléphone professionnel. Elles ne contiennent{' '}
        <strong>aucune donnée de santé ni aucune donnée personnelle privée</strong>.
      </p>
      <p>
        La base légale de ce traitement est l’<strong>intérêt légitime</strong>{' '}
        de constituer un annuaire médical utile aux patients, portant sur des
        données professionnelles déjà rendues publiques par le praticien ou par
        des annuaires tiers. Ce traitement ne repose pas sur votre consentement,
        puisqu’il a lieu avant tout contact&nbsp;: c’est précisément pourquoi le
        droit d’opposition ci-dessous est inconditionnel.
      </p>
      <p>
        <strong>Vous êtes médecin et votre fiche est publiée&nbsp;?</strong>{' '}
        Chaque fiche non revendiquée porte, en haut de page, deux liens
        directs&nbsp;: en revendiquer la propriété pour la corriger, ou en{' '}
        <strong>demander le retrait</strong>. Le retrait est de droit, sans
        justification à fournir, et n’est pas conditionné à un échange
        commercial. Une fiche retirée n’est pas seulement dépubliée&nbsp;: elle
        est marquée de façon permanente afin qu’un import ultérieur ne puisse
        pas la republier.
      </p>
      <p>
        Vous pouvez également écrire à{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> en indiquant le
        nom figurant sur la fiche. Nous indiquons sur demande la{' '}
        <strong>source</strong> exacte dont provient chaque information publiée.
      </p>

      <h2>5. Caractère sensible des données de santé</h2>
      <p>
        Les données de santé bénéficient d’une protection renforcée. Leur accès
        est limité aux personnes qui en ont besoin dans le cadre du soin
        (principalement le médecin concerné et, sous sa responsabilité, son
        assistant(e)). Snaptle ne vend jamais vos données et ne les utilise pas à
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
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a> en précisant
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
        à <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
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
        المسؤول عن معالجة البيانات هو <strong>Agrogo SARL</strong>، الشركة
        الناشرة لصحتي. لأي سؤال يتعلّق ببياناتك، راسلنا على{' '}
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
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

      <h2 id="fiches-importees-ar">4 مكرر. صفحات الأطباء المنشورة دون تسجيل</h2>
      <p>
        جزء من الصفحات المهنية المنشورة على صحّتي تم إعداده انطلاقًا من{' '}
        <strong>أدلة مهنية عمومية</strong> (الصفحات الصفراء والأدلة الطبية على
        الإنترنت)، قبل أي اتصال بالطبيب المعني. هذه الصفحات مُعلَّمة بأنها{' '}
        <strong>غير مُطالَب بها</strong>، ولا تتضمّن سوى معطيات مهنية عمومية
        أصلًا&nbsp;: الاسم، التخصص، عنوان العيادة ورقم الهاتف المهني. ولا
        تتضمّن <strong>أي بيانات صحية ولا أي معطيات شخصية خاصة</strong>.
      </p>
      <p>
        الأساس القانوني لهذه المعالجة هو <strong>المصلحة المشروعة</strong> في
        إنشاء دليل طبي مفيد للمرضى، ويتعلّق بمعطيات مهنية سبق أن جُعلت عمومية.
        هذه المعالجة لا تقوم على موافقتكم لأنها تسبق أي اتصال — ولهذا بالضبط
        فإنّ حق الاعتراض أدناه غير مشروط.
      </p>
      <p>
        <strong>أنتم طبيب وصفحتكم منشورة؟</strong> كل صفحة غير مُطالَب بها تحمل
        في أعلاها رابطين مباشرين&nbsp;: المطالبة بملكيتها لتصحيحها، أو{' '}
        <strong>طلب سحبها</strong>. السحب حق مكفول، دون تبرير، وغير مشروط بأي
        تعامل تجاري. والصفحة المسحوبة لا تُزال فقط من النشر، بل تُعلَّم بشكل دائم
        حتى لا يعيد أي استيراد لاحق نشرها.
      </p>
      <p>
        يمكنكم أيضًا مراسلتنا على{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> مع ذكر الاسم
        الوارد في الصفحة. ونبيّن عند الطلب <strong>المصدر</strong> الدقيق لكل
        معلومة منشورة.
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
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a> مع توضيح طلبك.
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
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
      </p>
    </>
  ),
};

const ary: LegalContent = {
  title: 'سياسة الخصوصية',
  intro: 'كيفاش صحتي كتجمع البيانات الشخصية ديالك وكتستعملها وكتحميها.',
  lastUpdated: '15 يوليوز 2026',
  body: (
    <>
      <p>
        صحتي كتعطي أهمية كبيرة لحماية الخصوصية ديالك. هاد الصفحة كتشرح شنو
        البيانات لي كنعالجو وشنو الحقوق ديالك. وهي كتمشي مع روح{' '}
        <strong>القانون رقم 09-08</strong> ديال حماية الأشخاص الذاتيين ف
        معالجة المعطيات ذات الطابع الشخصي، ومع مبادئ{' '}
        <strong>
          اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP)
        </strong>
        .
      </p>

      <h2>1. شكون المسؤول على المعالجة</h2>
      <p>
        المسؤول على معالجة البيانات هو <strong>Agrogo SARL</strong>، الشركة
        اللي كتنشر صحتي. إلا عندك شي سؤال على البيانات
        ديالك، راسلنا على{' '}
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
      </p>

      <h2>2. شنو البيانات لي كنجمعو</h2>
      <p>حسب كيفاش كتستعمل المنصة، يمكن نعالجو&nbsp;:</p>
      <ul>
        <li>
          <strong>بيانات الهوية</strong>&nbsp;: السمية والنسب، وبالنسبة
          للأطباء معلومات الملف المهني (التخصص، المدينة، اللغات، التعريف).
        </li>
        <li>
          <strong>بيانات الاتصال</strong>&nbsp;: نمرة التيليفون (كتستعمل
          للاتصال وللدخول)، وإلا كان، الإيميل.
        </li>
        <li>
          <strong>بيانات المواعيد</strong>&nbsp;: الطبيب لي ختاريتي، النهار
          والوقت، وحالة الموعد.
        </li>
        <li>
          <strong>البيانات الصحية (بيانات حسّاسة)</strong>&nbsp;: المعلومات
          الطبية المربوطة بموعد ولا بوصفة لي كيدخّلها الطبيب ف إطار العلاج.
        </li>
        <li>
          <strong>الآراء</strong>&nbsp;: النقطة والتعليق لي كتنشر من بعد
          موعد.
        </li>
        <li>
          <strong>البيانات التقنية</strong>&nbsp;: معلومات ضرورية بزاف باش
          تخدم الخدمة ويكون فيها الأمان (بحال سجلّات الاتصال).
        </li>
      </ul>

      <h2>3. علاش كنستعملو البيانات</h2>
      <p>كنستعملو البيانات ديالك باش&nbsp;:</p>
      <ul>
        <li>نصاوبو وندبّرو الحساب ديالك، ونعرفوك بكود (OTP) كيوصل ف التيليفون&nbsp;؛</li>
        <li>نخلّيوك تقلّب على الأطباء وتحجز المواعيد&nbsp;؛</li>
        <li>نخلّيو الطبيب يضمن التتبّع، وإلا لزم، يكتب الوصفات&nbsp;؛</li>
        <li>ننشرو الآراء ونراقبوها&nbsp;؛</li>
        <li>نصيفطو ليك إشعارات مفيدة (تذكير، تأكيد)&nbsp;؛</li>
        <li>نضمنو الأمان، نمنعو النصب، ونحترمو الالتزامات القانونية ديالنا.</li>
      </ul>

      <h2>4. الأساس القانوني والموافقة</h2>
      <p>
        المعالجة كتبنى حسب الحالة على&nbsp;: <strong>الموافقة ديالك</strong>{' '}
        (خصوصاً ف البيانات الصحية، لي هي بيانات حسّاسة)، و
        <strong>تنفيذ الخدمة</strong> لي طلبتي (حجز موعد)، واحترام{' '}
        <strong>الالتزامات القانونية</strong> ديالنا. وملي كيطلب القانون هادشي،
        معالجة البيانات الحسّاسة كتخضع للمساطر المطلوبة عند اللجنة الوطنية
        (CNDP). وتقدر تسحب الموافقة ديالك فأي وقت، بلا ما يأثّر هادشي على
        المعالجات لي دازو من قبل.
      </p>

      <h2>4 مكرر. صفحات الأطباء اللي تنشرات بلا تسجيل</h2>
      <p>
        شي حصة من الصفحات المهنية اللي كاينة ف صحّتي تجمعات من{' '}
        <strong>أدلة مهنية عمومية</strong> (الصفحات الصفراء والأدلة الطبية
        أونلاين)، قبل ما نتواصلو مع الطبيب. هاد الصفحات معلّمين بللي{' '}
        <strong>ماشي مطالَب بيهم</strong>، وفيهم غير معلومات مهنية اللي أصلًا
        عمومية&nbsp;: السمية، التخصص، عنوان الكابيني ورقم التيليفون ديال
        الخدمة. ماكاين فيهم <strong>حتى معلومة صحية ولا معطى شخصي خاص</strong>.
      </p>
      <p>
        الأساس القانوني ديال هادشي هو <strong>المصلحة المشروعة</strong> باش
        نديرو دليل طبي كينفع المرضى، وكيخص معلومات مهنية اللي أصلًا ولّات
        عمومية. هادشي ماكيتبناش على الموافقة ديالك حيت كيوقع قبل أي اتصال —
        وعلاش حق الاعتراض اللي تحت ماعندو حتى شرط.
      </p>
      <p>
        <strong>نتا طبيب والصفحة ديالك منشورة؟</strong> كل صفحة ماشي مطالَب بيها
        فيها فوق جوج روابط&nbsp;: تطالب بيها باش تصلّحها، ولا{' '}
        <strong>تطلب تسحابها</strong>. السحب حق ديالك، بلا ما تبرّر، وماشي
        مربوط بشي تعامل تجاري. والصفحة اللي تسحبات ماكتّمحاش غير من النشر، بل
        كتعلّم بشكل دائم باش حتى استيراد جاي ماينشرهاش من جديد.
      </p>
      <p>
        تقدر تكتب لينا ف{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> وتعطينا السمية
        اللي فالصفحة. وكنبيّنو لك إلا طلبتي <strong>المصدر</strong> بالضبط ديال
        كل معلومة منشورة.
      </p>

      <h2>5. البيانات الصحية حسّاسة</h2>
      <p>
        البيانات الصحية عندها حماية زايدة. والدخول ليها محدود غير ف الناس لي
        محتاجينها ف إطار العلاج (أساساً الطبيب المعني، وتحت المسؤولية ديالو،
        المساعد/المساعدة ديالو). صحتي عمّرها ما كتبيع البيانات ديالك وما
        كتستعملهاش ف الإشهار.
      </p>

      <h2>6. مع شكون كنقاسمو البيانات</h2>
      <p>
        البيانات ديالك ما كتقاسمش غير مع&nbsp;: الطبيب المعني بالموعد ديالك،
        والمزوّدين التقنيين لي كيعاونونا باش تخدم الخدمة (الاستضافة، صيفطان
        الرسائل القصيرة) غير ف الحدود ديال المهمة ديالهم، والسلطات ملي كيفرض
        القانون هادشي. وكنفرضو على المزوّدين ديالنا ضمانات ديال السرية والأمان.
      </p>

      <h2>7. شحال كنحتافظو بالبيانات</h2>
      <p>
        كنحتافظو بالبيانات ديالك مادام الحساب ديالك خدّام ومادام هادشي ضروري
        للأغراض الموصوفة، من بعد ف المدد لي كيفرضها القانون (خصوصاً البيانات
        المربوطة بالتزامات قانونية). ومن بعد هادشي، البيانات كتمحى ولا كتولّي
        مجهولة الهوية.
      </p>

      <h2>8. الأمان</h2>
      <p>
        كنديرو تدابير تقنية وتنظيمية مناسبة باش نحميو البيانات ديالك&nbsp;:
        مراقبة الدخول، تشفير التبادلات، الدخول بكود لمرة وحدة، والتسجيل. وحيت
        ماكاين حتى نظام كامل، كنطلبو منك تحمي المعرّفات ديالك.
      </p>

      <h2>9. الحقوق ديالك</h2>
      <p>حسب القانون 09-08، عندك هاد الحقوق على البيانات ديالك&nbsp;:</p>
      <ul>
        <li>
          <strong>حق الاطّلاع</strong>&nbsp;: تعرف شنو البيانات لي كتخصّك
          وكتعالج.
        </li>
        <li>
          <strong>حق التصحيح</strong>&nbsp;: تصلّح بيانات ماشي دقيقة ولا ناقصة.
        </li>
        <li>
          <strong>حق المحو</strong>&nbsp;: تطلب تمحى البيانات ديالك، مع مراعاة
          الالتزامات القانونية ديالنا ف الاحتفاظ.
        </li>
        <li>
          <strong>حق الاعتراض</strong>&nbsp;: تعترض، لسبب مشروع، على معالجة
          البيانات ديالك.
        </li>
      </ul>

      <h2>10. كيفاش تمارس الحقوق ديالك</h2>
      <p>
        باش تمارس هاد الحقوق، راسلنا على{' '}
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a> وقول لينا شنو
        بغيتي. ويمكن نطلبو منك شي حاجة تثبت الهوية ديالك باش نحميو الحساب
        ديالك، وكنجاوبو ف الآجال لي كينصّ عليهم القانون. وتقدر تمشي حتى عند{' '}
        <strong>اللجنة الوطنية (CNDP)</strong> إلا شفتي بلي الحقوق ديالك ما
        تحترماتش.
      </p>

      <h2>11. التعديلات</h2>
      <p>
        هاد السياسة يمكن تتبدّل. وإلا كان تغيير مهم، غادي نعلموك بطريقة مناسبة.
      </p>

      <h2>12. الاتصال</h2>
      <p>
        إلا عندك شي سؤال على البيانات الشخصية ديالك، راسلنا على{' '}
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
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
      'La politique de confidentialité de Snaptle, conforme à l’esprit de la loi 09-08 relative à la protection des données personnelles et aux principes de la CNDP : données collectées, finalités, base légale, durée de conservation, sécurité et droits des personnes.',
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
