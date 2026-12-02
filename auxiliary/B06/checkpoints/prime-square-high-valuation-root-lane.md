# B06 checkpoint: sharp high-valuation prime-square lane

**Status:** proved local \(O(\sqrt n)\) upper bound with a matching \(\Omega(\sqrt n)\) construction. Full prime-square AP count remains OPEN because the unit-target lane is not yet saved.

## Exact identity

For \(P(X)=X^3\), \(q=n\), \(x-y=nm\), \(r=x+y\),
\[
4d=m(3r^2+n^2m^2).
\]
On \(d=b+p^2j\), this gives
\[
3mr^2\equiv C_m:=4b-n^2m^3\pmod{p^2}.
\]

## High-valuation theorem

If \(p>4n\), \(p>3\), and \(p^2\mid C_m\), then \(p\mid r\). The cubic \(4b-n^2m^3\) has at most three roots modulo \(p^2\) in the relevant signed interval: its roots modulo \(p\) are nonzero and simple, so Hensel lifting is unique. For each of at most three \(m\)'s, the real AP window restricts \(r^2\) to an interval of length \(4p^2(n-1)/(3|m|)\); the multiples of \(p\) in its square-root preimage number \(O(1+\sqrt{n/|m|})=O(\sqrt n)\). Total: \(O(\sqrt n)\), uniformly in the AP offset.

## Matching lower family

For odd \(n\ge17\), choose prime \(n^{3/2}<p\le2n^{3/2}\). Set
\[
y_0=(p-n)/2,\quad x_0=y_0+n,\quad b=(x_0^3-y_0^3)/n.
\]
Then \(x_0+y_0=p\) and \(4b-n^2=3p^2\). With \(T\) maximal such that \(3T(T+1)\le n-1\), the endpoints
\[
y_t=y_0+pt,\quad x_t=y_t+n,\quad 0\le t\le T
\]
satisfy
\[
(x_t^3-y_t^3)/n=b+3p^2t(t+1).
\]
They give \(T+1\asymp\sqrt n\) actual chords in one positive noncentral length-\(n\) AP of prime-square step \(p^2\), at root height \(O(n^2)\). Thus the high-valuation exponent is sharp.

## Valuation split

- \(v_p(C_m)=0\): unit target, at most two roots modulo \(p^2\) for each \(m\); current global contribution only \(O(n)\).
- \(v_p(C_m)=1\): impossible because \(3mr^2\) cannot have valuation exactly one.
- \(v_p(C_m)\ge2\): sharp \(O(\sqrt n)\) theorem above.

## Mainline interface

The mainline AP fourth-cut estimate's per-score divisor bound implicitly treats the AP menu as a deduplicated union. The separate cross-AP construction refutes only a label-summed interpretation without overlap control. Make the union semantics explicit wherever \(g_{\rm AP}\) is defined.

## Regression

auxiliary/B06/experiments/prime_square_high_valuation_lane_checks.py checks the exact identity, Hensel-root count, the high-valuation upper-lane mechanism, and the matching \(\sqrt n\) endpoint family. Finite tests are not a proof of the asymptotic theorem; the proof above supplies that.

## Next active subclaim

Attack \(v_p(C_m)=0\) for \(p^2\in(n^3,4n^3]\), noncentral offsets, and actual integer roots. Seek a strict saving over \(O(n)\), or a matching unit-target family. Keep the valuation-one empty case and the sharp high-valuation \(\sqrt n\) family separate.
