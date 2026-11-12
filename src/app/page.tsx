export default function Home() {
  const version = process.env.APP_VERSION ?? 'dev';

  return (
    <main className="container">
      <h1>nextjs-app-test-3</h1>
      <p>{"NextJS APP TEST 3"}</p>
      <dl>
        <dt>Propietario</dt>
        <dd>{"user:default/jfstar"}</dd>
        <dt>Versión</dt>
        <dd>
          <code>{version}</code>
        </dd>
      </dl>
      <p className="hint">
        Servicio generado con el golden path de Next.js del portal interno.
        Edita <code>src/app/page.tsx</code> para empezar.
      </p>
    </main>
  );
}
