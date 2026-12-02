import { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      campus: props.campus || 'Magallanes, Makati City',
      institution: props.institution || 'Asia Pacific College',
      program: props.program || 'BS Information Technology',
      yearLevel: props.yearLevel || '2nd Year Undergraduate',
      school:
        props.school || 'School of Computing and Information Technologies',
    };
  }

  render() {
    const { campus, institution, program, yearLevel, school } = this.state;

    return (
      <aside
        className="apc-dossier flex h-full flex-col justify-between gap-4"
        aria-label="Academic Credential Summary"
      >
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Academic Profile
          </p>
          <p className="text-lg font-bold leading-snug text-[var(--heading)]">
            {program}
          </p>
          <p className="text-sm font-medium text-[var(--text)]">{yearLevel}</p>
        </div>

        <dl className="grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-3 text-sm">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Institution
            </dt>
            <dd className="font-semibold text-[var(--text)]">{institution}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Department &amp; Campus
            </dt>
            <dd className="apc-dossier-meta">
              {school}, {campus}
            </dd>
          </div>
        </dl>
      </aside>
    );
  }
}

export default LegacyBadge;
