# B06 checkpoint — exact fibres and valuation-sensitive lifts (2026-12-02)

1. **Simplification proved.** For fixed integral cubic \(P\), every nonzero exact score fibre \(P(x)-P(y)=D\) has at most \(4\tau(|D|)\) off-diagonal integer lifts. The zero fibre is an Eisenstein norm equation and has \(O_P(1)\) off-diagonal lifts. Therefore any pre-supplied set of \(L\) normalized scores at fixed \(q\) has at most \(M^\eta L\) endpoint pairs. The length-\(n\) AP endpoint bound \(n^{1+o(1)}\) does not require AP structure; the section proof remains relevant for its \(O_P(n)\) prime-power refinement and for windows longer than \(n\).

2. **Long-window extension proved.** For an AP of \(L\) terms, \(q\asymp n\), roots \(O(n^2)\), and \(s\le Cn^4\),
\[
W(\mathcal I)\ll_P 4^{\omega(36|A|s)}
\left(n+\sqrt{nL}\sum_{r\mid s}r^{-1/2}\right).
\]
Combining with the exact-score fibre gives \(W\ll n^\eta\min\{L,n+\sqrt{nL}\}\). Prime-power steps have \(O_P(n+\sqrt{nL})\).

3. **Weighted signed bank bound.** A pre-exposure menu of \(J\) APs in one named bank, with original complex endpoint weights of modulus at most one, has positive fourth energy
\[
E_+\ll M^\eta J^3\min\{L,n+\sqrt{nL}\Sigma_{-1/2}(s)\}^{3}.
\]
Reflection handles either signed orientation; Hölder preserves the exact mixed four-role equality.

4. **Main integration audit.** The generic B06 bound over \(O(P^3Q)\) banks is \(M^\eta P^3QJ^3n^3\), requiring \(3\log_nJ+8a+5\beta<1/2+2\delta\). The live main AP cut is stronger by the actual own-row factor \(P^{-1}\) per chord and has baseline \(3\log_nJ+5a+5\beta<1/2+2\delta\). Bank labels do not intrinsically bound per-bank \(J\); that requires a separate structural restriction.

5. **Refined local arithmetic.** For \(p^e\parallel D\), a target of valuation \(2t<e\) has at most two (four for \(p=2\)) square-root classes modulo \(p^{e-t}\); a unit target has full pitch \(p^e\). The exact B06 target \(c_m\) is now exposed in the note. The naive claim \(\gcd(m,s)=1\Rightarrow m\mid b\) is refuted by \(m=5,s=4,b=1,j=1\).

6. **Finite regression.** The script verifies the exact-score fibres, valuation-dependent square-root pitches for \(p\le11,e\le5\), the coprime-lift counterexample, and exact AP occupancies in the pure-cubic test bank. These tests are not a proof of sublinear occupancy.

**Still OPEN:** a power-saving count for genuinely noncentral large-step APs beyond \(n^{1+o(1)}\), or a matching \(\gg n\) construction. The issue remains open.
