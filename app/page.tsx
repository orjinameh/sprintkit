import ProofLab from '@/components/ProofLab';
import WorkItems from '@/components/WorkItems';

export default function Page() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Provenance Seal</p>
          <h1>Proof, not a promise.</h1>
          <p className="lede">Transform a messy thread locally, then crack the seal to see the exact rule and the requests the browser actually observed.</p>
        </div>
      </header>
      <ProofLab />
      <div className="dashboard-grid secondary-surface">
        <WorkItems />
      </div>
    </main>
  );
}
