# B06 agent log

## Current claim

**PROVED:** For a fixed integral cubic \(P\), \(q\asymp n\), root height \(O(n^2)\), and any supplied length-\(n\) AP of normalized scores \(d=(P(x)-P(y))/q\) with \(q\mid x-y\), the number of non-diagonal integer endpoint pairs in that AP is \(O_{P,\epsilon}(n^{1+\epsilon})\), uniformly for \(s\le Cn^4\). Prime-power steps satisfy \(O_P(n)\).

## Impact

Every supplied AP in the requested large-step range captures at most \(n^{1+o(1)}\) of the \(n^2\) ambient endpoint pairs. The proof also removes the derivative-unit and prime-modulus restrictions for this local AP count. The positive fourth-energy consequence for one AP is \(M^\eta n^{3+o(1)}\).

## Proof mechanism

Exact depressed-cubic identity; fix signed quotient \(m=(x-y)/q\); reduce to a square congruence modulo \(D_m=36|A|s/\gcd(3m,36|A|s)\); use square-root lanes of pitch at least \(D_m^{1/2}\); intersect with the real AP window; sum the non-coprime sections by \(\sum_{r\mid s}r^{-1/2}\).

## Exponent ledger

- \(|m|\ll n\).
- Per section: \(4^{\omega(36|A|s)}(1+\sqrt{n\gcd(m,s)/|m|})\).
- Sum over sections: \(4^{\omega(36|A|s)}n(1+\sum_{r\mid s}r^{-1/2})\).
- Polynomial-height \(s\le Cn^4\): \(n^{1+o(1)}\).
- Prime-power \(s\): \(O_P(n)\).

## Obstruction / failed shortcut

The assumption \(\gcd(m,s)=1\) is false on an explicit positive-root family. Replacing the length-\(n\) AP by the whole residue class modulo \(s\) is too weak: that residue class can hold \(\asymp n\) actual chords with indices separated by \(>n\).

## Files

- auxiliary/B06/large-step-normalized-chord-ap.md
- auxiliary/B06/experiments/large_step_normalized_chord_ap_checks.py
- auxiliary/B06/checkpoints/large-step-normalized-chord-ap.md

## Next

Lift the single-AP bound to a bank with a pre-exposure menu of \(J\) APs, preserve the exact endpoint weights and signed roles, and compare \(J^3n^3\) with the live main exponent ledger. Continue with central/squarefree/prime-power refinements rather than stopping at this first theorem.


## 2026-12-02 continuation 2 — exact-score fibre, long-window bank, and valuation pitch

### 1. The length-n AP endpoint count is subsumed by exact-score fibres

For nonzero \(D\), \(h=x-y\) divides \(D=P(x)-P(y)\), and each signed divisor \(h\) leaves a quadratic in the base endpoint. Hence the exact score fibre is at most \(4\tau(|D|)\). The zero fibre is the positive-definite Eisenstein norm
\[
(3Ax+B)^2+(3Ax+B)(3Ay+B)+(3Ay+B)^2=3B^2-9AC,
\]
so its off-diagonal count is \(O_P(1)\).

Therefore any pre-supplied set of \(L\) distinct exact scores at fixed \(q\) has \(M^{o(1)}L\) endpoint pairs. In particular the length-n AP theorem's \(n^{1+o(1)}\) part does not need AP structure, step restrictions, or noncentrality. The quadratic-section proof remains useful for its epsilon-free prime-power \(O_P(n)\) bound and for AP windows longer than n.

### 2. Arbitrary-length AP extension

For an AP of L terms, the section interval has squared-width
\[
\Delta_m=12|A|s(L-1)/|m|.
\]
The uniform square-root pitch gives
\[
W(\mathcal I)\ll_P4^{\omega(36|A|s)}
\left(n+\sqrt{nL}\sum_{r\mid s}r^{-1/2}\right).
\]
Combining with exact-score fibres yields
\[
W(\mathcal I)\ll_{P,\eta}n^\eta\min\{L,n+\sqrt{nL}\}.
\]
For prime-power s, the section bound is \(O_P(n+\sqrt{nL})\); for squarefree/smooth mixtures, the arithmetic factor is subpower.

### 3. Weighted and signed pre-exposure menu

For J APs of length at most L in one named bank, and the original complex endpoint weights with modulus at most one, the positive score majorant has fourth energy
\[
E_+\ll M^\eta J^3\min\{L,n+\sqrt{nL}\Sigma_*\}^{3}.
\]
This keeps the exact endpoint weights; a signed role is a reflection of the score coordinate, and the exact mixed four-role relation is retained by Hölder. For differing menu steps use the maximum \(\Sigma_*=\max_j\sum_{r\mid s_j}r^{-1/2}\). The menu must be fixed before the counted role and other independent collision roles are integrated.

The bank labels do not bound J. One-point APs can encode every distinct score, so a small J must come from a separate structural menu-generation theorem.

### 4. Main exponent comparison

The generic B06 bound summed over \(O(P^3Q)\) banks is \(M^\eta P^3QJ^3n^3\), which is absorbed by the live \(B_4=n^{6+2\delta}/(P^5Q^4)\) only if
\[
3\log_nJ+8a+5\beta<1/2+2\delta.
\]
The main own-row/derivative-unit AP cut is stronger, with baseline condition \(3\log_nJ+5a+5\beta<1/2+2\delta\). B06 does not replace that main small-Q result.

### 5. Valuation-sensitive square-root pitch

For \(p^e\parallel D\), if \(v_p(c)\ge e\), roots lie in one class modulo \(p^{\lceil e/2\rceil}\). If \(v_p(c)=2t<e\), odd valuation gives no roots, and even valuation gives at most two classes for odd p (four for p=2) modulo \(p^{e-t}\). A unit target has full pitch \(p^e\). The exact B06 residue \(c_m\) and the refined per-section bound are recorded in the new note.

The naive coprime shortcut is false: \(m=5,s=4,b=1,j=1\) has \((m,s)=1\) and \(m\mid b+sj\), but \(m\nmid b\).

### 6. Durable files and live successor

- auxiliary/B06/notes/exact-score-fibres-and-valuation-sensitive-sections.md
- auxiliary/B06/checkpoints/exact-score-fibres-and-valuation-sensitive-sections.md
- auxiliary/B06/experiments/exact_score_fibre_valuation_pitch_checks.py

The regression checks exact score fibres, p-adic root pitches for \(p\le11,e\le5\), the coprime-lift counterexample, and exact finite AP occupancies for the pure cubic test bank. The finite search is not an asymptotic theorem.

**OPEN:** prove a power saving for a genuinely noncentral large-step sector beyond \(n^{1+o(1)}\), or construct a matching \(\gg n\) family. Keep \(b=0\), squarefree steps, and high-valuation prime-power targets separate.


## 2026-12-02 continuation 3 — exact prime-step cross-AP reuse obstruction

### Exact construction

For \(P(X)=X^3\), \(q=n\), \(y=n^2\), \(x=2n^2\),
\[
x-y=qn,\qquad d_0=(x^3-y^3)/q=7n^5.
\]
For every prime \(\ell\in[n^3,n^4]\), the distinct length-\(n\) AP
\[
I_\ell=d_0+\ell\{0,\ldots,n-1\}
\]
is a noncentral positive prime-step progression, and every one contains the same actual endpoint pair at index zero. The menu is determined by \(n\) and \(P\), not by post-exposure inspection of the marked role. By PNT,
\[
J=\pi(n^4)-\pi(n^3)\sim n^4/(4\log n).
\]

If AP labels are summed, the same original endpoint weight is repeated \(J\) times with the same phase. The positive majorant therefore has \(E_+\ge J^4|w_e|^4\), which exceeds the local \(J^3n^3\) scale when \(J>n^3\). This is an exact counterexample to ignoring AP-label multiplicity. It does not refute a deduplicated-union estimate or establish a lower bound after cancellation between different endpoints sharing a score.

### Overlap-sensitive replacement

For realized score support \(\mathcal D\), define
\[
\mathfrak O_{\mathcal D}=\sum_{v\in\mathcal D}\mu(v)^2
=\sum_{\ell,\ell'}|\mathcal D\cap I_\ell\cap I_{\ell'}|.
\]
The exact-score divisor-fibre bound \(r(v)\ll n^\eta\), together with Young's inequality, gives
\[
E_+\ll n^{4\eta}(JL)^2\mathfrak O_{\mathcal D}
\]
for a label-summed menu of APs of length at most \(L\). This is a valid safe bound with original endpoint weights controlled by their positive majorant. It recovers \(J^3L^3\) only when the realized score support has overlap energy \(O(JL)\).

### Regression and correction

- New note: auxiliary/B06/notes/cross-ap-prime-step-reuse-obstruction.md
- New checkpoint: auxiliary/B06/checkpoints/cross-ap-prime-step-reuse-obstruction.md
- New regression: auxiliary/B06/experiments/cross_ap_prime_step_reuse.py
- The finite sieve regression checks \(n=11,13,17,19\), including \(J>n^3\), exact score, root height, AP length, prime-step range, and the \(J^4>J^3n^3\) lower bound.
- Do **not** carry forward the earlier conversational \(n^{3/5}\) shared-score / \(n^{2/5}\) threshold assertion: it was not backed by a committed exact construction or verified proof. The prime-step common-score construction above is the current verified obstruction.

### Live successor

The remaining question is now sharply conditional: determine from the actual mainline use whether AP labels are summed or whether the role is a deduplicated union. If labels are summed, prove a structural upper bound on \(\mathfrak O_{\mathcal D}\) from the menu-generation rule. If unioned, this obstruction is irrelevant to that role and B06 must return to a strict noncentral prime-power saving. No global B06 closure is claimed.


## 2026-12-02 continuation 4 — sharp high-valuation prime-square lane

### Exact normal form

For \(P(X)=X^3\), \(q=n\), \(x-y=nm\), \(r=x+y\),
\[
4d=m(3r^2+n^2m^2).
\]
On \(d=b+p^2j\),
\[
3mr^2\equiv C_m:=4b-n^2m^3\pmod{p^2}.
\]
For \(p>4n\), \(p>3\), and the root box \(|x|,|y|\le2n^2\), every nonzero \(m\) is a p-unit.

### Proved high-valuation bound

If \(p^2\mid C_m\), then \(p\mid r\). The cubic \(4b-n^2m^3\) has at most three roots modulo \(p^2\) in \(|m|\le4n\): each root modulo p is nonzero and simple, so it has a unique Hensel lift. For each such m, the AP window restricts \(r^2\) to an interval of length \(4p^2(n-1)/(3|m|)\), whose square-root preimage contains \(O(1+\sqrt{n/|m|})=O(\sqrt n)\) multiples of p. Total high-valuation endpoint count is \(O(\sqrt n)\), uniformly in b.

### Matching lower construction

For odd \(n\ge17\), choose \(n^{3/2}<p\le2n^{3/2}\). Let
\[
y_0=(p-n)/2,\quad x_0=y_0+n,\quad b=(x_0^3-y_0^3)/n.
\]
Then \(x_0+y_0=p\) and \(4b-n^2=3p^2\). With \(T\) maximal such that \(3T(T+1)\le n-1\), the endpoints \(y_t=y_0+pt,\ x_t=y_t+n\) satisfy
\[
(x_t^3-y_t^3)/n=b+3p^2t(t+1),\qquad 0\le t\le T.
\]
All endpoints lie in the \(O(n^2)\) box and give \(T+1\asymp\sqrt n\) distinct chords in one positive noncentral length-n AP with prime-square step \(p^2\). Thus the high-valuation sector is sharply \(\Theta(\sqrt n)\).

### Valuation split and live gap

- \(v_p(C_m)=1\): impossible.
- \(v_p(C_m)\ge2\): sharp \(\Theta(\sqrt n)\) lane proved.
- \(v_p(C_m)=0\): at most two roots modulo \(p^2\) per m, but the present global count is still \(O(n)\). This unit-target lane is the next active subclaim; no full \(O(\sqrt n)\) AP theorem is claimed.

### Mainline AP interface audit

The mainline AP fourth-cut's per-score divisor multiplicity estimate, independent of J, implicitly treats the menu as a deduplicated union. The cross-AP prime-step counterexample applies only if AP labels are summed. Keep the union interpretation explicit; it is not a reason to discard the mainline union estimate.

### Durable files and regression

- auxiliary/B06/notes/prime-square-high-valuation-root-lane.md
- auxiliary/B06/checkpoints/prime-square-high-valuation-root-lane.md
- auxiliary/B06/experiments/prime_square_high_valuation_lane_checks.py

The finite exact checks use \(n=17,19,23,31,51,101,201,501\); the proof above, not the finite checks, supplies the asymptotic upper bound.

**OPEN:** prove a strict saving in the unit-target \(v_p(C_m)=0\) sector for noncentral prime-square steps, or construct a matching unit-target family. Keep the high-valuation \(\Theta(\sqrt n)\) family as the sharp negative control.
