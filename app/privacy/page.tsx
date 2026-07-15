import type { Metadata } from 'next';
import { LegalShell } from '@/components/LegalShell';

const LAST_UPDATED = '15 juillet 2026';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description:
    'La politique de confidentialité de Sehaty, conforme à l’esprit de la loi 09-08 relative à la protection des données personnelles et aux principes de la CNDP : données collectées, finalités, base légale, durée de conservation, sécurité et droits des personnes.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalShell
      title="Politique de confidentialité"
      intro="Comment Sehaty collecte, utilise et protège vos données personnelles."
      lastUpdated={LAST_UPDATED}
    >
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
    </LegalShell>
  );
}
