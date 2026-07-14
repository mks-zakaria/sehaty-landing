import { BookCta } from '@/components/BookCta';

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand/5 to-white">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 py-24 text-center">
          <span className="rounded-full bg-brand-mint/15 px-4 py-1 text-sm font-semibold text-brand-mint">
            Votre santé, simplement
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-brand-dark sm:text-5xl">
            Sehaty — trouvez et réservez votre médecin
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Recherchez un médecin de confiance près de chez vous, consultez ses
            disponibilités et réservez votre rendez-vous en ligne en quelques
            secondes.
          </p>
          <div className="mt-2">
            <BookCta label="Prendre rendez-vous" />
          </div>
        </div>
      </section>

      {/* Simple value props */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            {
              title: 'Trouvez le bon médecin',
              body: 'Par spécialité et par ville, avec les avis de vrais patients.',
            },
            {
              title: 'Réservez en ligne',
              body: 'Choisissez un créneau qui vous convient, sans appel téléphonique.',
            },
            {
              title: 'Soyez rappelé',
              body: 'Recevez des rappels pour ne jamais manquer un rendez-vous.',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-brand-dark">
                {f.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Sehaty
      </footer>
    </main>
  );
}
