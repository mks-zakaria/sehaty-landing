import type { Metadata } from 'next';
import { LegalShell } from '@/components/LegalShell';

const LAST_UPDATED = '15 juillet 2026';

export const metadata: Metadata = {
  title: 'Droit de réponse',
  description:
    'Le droit de réponse sur Sehaty : toute personne évaluée (médecin ou patient) peut répondre à un avis la concernant, le signaler ou le contester, avec une procédure de retrait et des délais indicatifs.',
  alternates: { canonical: '/right-of-reply' },
};

export default function RightOfReplyPage() {
  return (
    <LegalShell
      title="Droit de réponse"
      intro="Toute personne évaluée peut répondre à un avis la concernant et le contester si besoin."
      lastUpdated={LAST_UPDATED}
    >
      <p>
        Les avis sur Sehaty vont dans les deux sens et sont publics. Pour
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
        <li>Ouvrez l’avis concerné depuis votre espace sur Sehaty.</li>
        <li>Sélectionnez l’option «&nbsp;Répondre&nbsp;».</li>
        <li>Rédigez votre réponse, puis soumettez-la.</li>
      </ul>
      <p>
        Comme les avis, les réponses sont soumises à modération et doivent
        respecter notre <a href="/review-policy">politique des avis</a>&nbsp;:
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
          <a href="mailto:moderation@sehaty.ma">moderation@sehaty.ma</a> en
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
        écrivez à <a href="mailto:moderation@sehaty.ma">moderation@sehaty.ma</a>.
      </p>
    </LegalShell>
  );
}
