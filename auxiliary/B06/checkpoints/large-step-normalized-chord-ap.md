# B06 checkpoint — 2026-12-02

CLAIM — For a fixed integral cubic, \(q\asymp n\), roots of height \(O(n^2)\), and one supplied length-\(n\) AP of normalized scores \(d=(P(x)-P(y))/q\), the number of non-diagonal actual integer endpoint pairs with \(q\mid x-y\) is \(O_{P,\epsilon}(n^{1+\epsilon})\), uniformly for polynomial-height steps \(s\le Cn^4\). For prime-power \(s\), it is \(O_P(n)\). PROVED in the owned note.

IMPACT — A strict \(n^{1-o(1)}\) deficit against the full \(n^2\) endpoint-pair envelope for every supplied AP in the target large-step range. The result is independent of derivative-unit assumptions and covers central as well as noncentral offsets.

PROOF — Depress the cubic by \(X=3Ax+B\), fix the signed stride quotient \(m=(x-y)/q\), and turn the exact AP condition into a square congruence for \(S=3A(x+y)+2B\). Square roots modulo \(D_m\) occupy \(4^{\omega(D_m)}\) classes at pitch at least \(D_m^{1/2}\). The real AP window gives \(S\)-interval length \(O((sn/|m|)^{1/2})\). Sum the resulting \(1+\sqrt{n\gcd(m,s)/|m|}\) bound over \(m\), using the divisor sum \(\sum_{r\mid s}r^{-1/2}\).

EXPONENTS — Explicit bound \(O_P(4^{\omega(36|A|s)}n(1+\sum_{r\mid s}r^{-1/2}))\); this is \(n^{1+o(1)}\) for \(s\le Cn^4\). For \(s=\ell^e\), both extra factors are bounded in terms of \(P\), giving \(O_P(n)\).

OBSTRUCTIONS — \(\gcd(m,s)=1\) is false. The actual family \(P(X)=X^3,q=n,s=n^3,m=n,x_t=n(t+n),y_t=nt\) has \(n/2\) chords in one residue class modulo \(s\), but their AP indices are separated by more than \(n\). This shows why the AP window and non-coprime divisor average must both be retained. No full scalar eighth or mixed signed-energy closure is claimed.

FILES — auxiliary/B06/large-step-normalized-chord-ap.md; auxiliary/B06/experiments/large_step_normalized_chord_ap_checks.py; auxiliary/B06/checkpoints/large-step-normalized-chord-ap.md.

NEXT — Integrate the AP endpoint count into the actual normalized chord bank. Determine the largest pre-exposure AP menu \(J\) allowed by the live bank labels, retain actual weights and signed roles, and compare \(J^3n^3\) with the main exponent ledger. Keep central, squarefree, and prime-power sectors separate when testing stronger aggregate savings.
