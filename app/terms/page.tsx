import type { Metadata } from 'next';
import { LegalShell } from '@/components/LegalShell';

const LAST_UPDATED = '15 juillet 2026';

export const metadata: Metadata = {
  title: 'Conditions d’utilisation',
  description:
    'Les conditions d’utilisation de Sehaty : qui peut utiliser la plateforme, la nature de la marketplace, l’absence de conseil médical, les paiements hors ligne, l’usage acceptable et le droit applicable.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalShell
      title="Conditions d’utilisation"
      intro="Les règles qui encadrent l’utilisation de la plateforme Sehaty."
      lastUpdated={LAST_UPDATED}
    >
      <p>
        Ces conditions d’utilisation (les «&nbsp;Conditions&nbsp;») régissent
        l’accès et l’utilisation de la plateforme Sehaty (le
        «&nbsp;Service&nbsp;»), accessible via ce site et l’application. En
        utilisant Sehaty, vous acceptez ces Conditions. Si vous ne les acceptez
        pas, veuillez ne pas utiliser le Service.
      </p>

      <h2>1. Qui peut utiliser Sehaty</h2>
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

      <h2>2. Ce qu’est Sehaty (et ce qu’il n’est pas)</h2>
      <p>
        Sehaty est une <strong>marketplace</strong> qui met en relation des
        patients et des médecins. Notre rôle se limite à faciliter la mise en
        relation et la prise de rendez-vous.
      </p>
      <p>
        <strong>
          Sehaty ne fournit aucun conseil, diagnostic ni traitement médical.
        </strong>{' '}
        Les informations disponibles sur la plateforme ne remplacent pas une
        consultation avec un professionnel de santé. En cas d’urgence, contactez
        les services d’urgence compétents.
      </p>

      <h2>3. Rendez-vous entre patient et médecin</h2>
      <p>
        Un rendez-vous pris via Sehaty constitue un engagement{' '}
        <strong>directement entre le patient et le médecin</strong>. Sehaty
        n’est pas partie à la relation de soin. Le médecin reste seul
        responsable de l’acte médical, de sa disponibilité et de la qualité des
        soins prodigués. Le patient est responsable de l’exactitude des
        informations qu’il communique et de sa présence au rendez-vous.
      </p>

      <h2>4. Abonnements et paiements</h2>
      <p>
        Les éventuels abonnements des médecins à Sehaty sont{' '}
        <strong>encaissés hors ligne, en espèces</strong>, dans le cadre d’un
        accord distinct.{' '}
        <strong>Sehaty ne traite aucun paiement en ligne</strong> et n’intervient
        pas dans le règlement des consultations, qui se fait directement entre le
        patient et le médecin selon les modalités propres au cabinet.
      </p>

      <h2>5. Usage acceptable</h2>
      <p>En utilisant Sehaty, vous vous engagez à ne pas&nbsp;:</p>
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
        Les avis publiés sur Sehaty sont soumis à notre{' '}
        <a href="/review-policy">politique des avis</a> et à un droit de réponse
        décrit dans notre <a href="/right-of-reply">page dédiée</a>. Vous êtes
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
        par la loi, Sehaty n’est pas responsable&nbsp;: des actes, décisions ou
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
        <a href="mailto:contact@sehaty.ma">contact@sehaty.ma</a>.
      </p>
    </LegalShell>
  );
}
