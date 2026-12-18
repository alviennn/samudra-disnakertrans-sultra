# Actor user flow v4 tasks

## Unit FLOW: Actor journeys and authentication clarification

- **Files:** `AGENTS.md`, `docs/vault/INTENT.md`, `docs/vault/PRD.md`, `docs/vault/changes/actor-flow-v4/`

- User correction (2026-12-13): website source excludes FigJam/user-flow assets. Local diagram exports and their README removed; board assets remain the reference.

| Bolt | Criteria | Status | Verification Evidence |
| --- | --- | --- | --- |
| FLOW-01 | AC-01, AC-02 | in-progress | Applicant and company images installed; ACT-JS02 login clarified. Admin image connector repair awaits user choice; Super Admin generated but not installed. Applicant order reopened by explicit user correction. |
| FLOW-02 | AC-03 | done | PASS: get_screenshot of node 15:188 visually confirms steps 3 Daftar/Login -> 4 Verifikasi KTP -> successful region check -> 5 Lengkapi Profil; upload returned placedOnNodeId 15:188; PRD/INTENT/AGENTS synchronized; scoped vault validation passes. |

- Figma session: `cc7d48d1-c5a3-4b56-a669-a761f8035a0d`.
- Target nodes: Pencari Kerja `15:188`, Perusahaan `64:160`, Admin Disnakertrans `64:176`, Super Admin `64:192`.
- Hidden original archives: `219:1658`, `219:1659`, `219:1660`, `219:1661`.
- ACT-JS02 updated nodes: `158:258`, `158:266`, `158:268`, `215:1628`, `215:1632`, `215:1636`.
- Workspace contains no Git repository or application; Git diff and application tests are not applicable. Verification concerns design content and document consistency only.
