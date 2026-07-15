import type { Metadata } from 'next';
import { LegalShell } from '@/components/LegalShell';

const LAST_UPDATED = '15 juillet 2026';

export const metadata: Metadata = {
  title: 'Politique des avis',
  description:
    'La politique des avis de Sehaty : avis réservés aux rendez-vous honorés, un avis par rendez-vous, modération avant publication, contenus interdits et procédure de signalement.',
  alternates: { canonical: '/review-policy' },
};

export default function ReviewPolicyPage() {
  return (
    <LegalShell
      title="Politique des avis"
      intro="Les règles qui garantissent des avis authentiques, utiles et respectueux."
      lastUpdated={LAST_UPDATED}
    >
      <p>
        Sehaty propose un système d’avis à double sens&nbsp;: après un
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
        <a href="mailto:moderation@sehaty.ma">moderation@sehaty.ma</a>. Nous
        examinons chaque signalement et pouvons retirer un avis non conforme.
        Nous nous efforçons de traiter les signalements dans un{' '}
        <strong>délai de quelques jours ouvrés</strong>.
      </p>

      <h2>6. Droit de réponse</h2>
      <p>
        La personne visée par un avis dispose d’un droit de réponse. Consultez
        notre page <a href="/right-of-reply">Droit de réponse</a> pour savoir
        comment répondre ou contester un avis.
      </p>

      <h2>7. Contact</h2>
      <p>
        Pour toute question sur cette politique, écrivez à{' '}
        <a href="mailto:moderation@sehaty.ma">moderation@sehaty.ma</a>.
      </p>
    </LegalShell>
  );
}
