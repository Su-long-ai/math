# Exact true two-port star slopes at one native shore

This note is about the two ports with the **same** center root, not the earlier two disjoint chord shifts. Work with a genuine fixed nonzero level
\[
 h=P(X)+P(V)-P(Y)-P(Z),\qquad j=X-Y,\quad k=X-Z,
\]
on four distinct actual roots of one normalized sign tail of \(A\), \(P(z)=z^3+\kappa z\), \(|A|=n\), height \(O_P(M)\). In a root-private synchronized CRT strip, freeze one whole **other** leaf. This reads its exact \(h\) and its original divisor-many native \(q\)'s. The following per-frozen-leaf estimates are \(O_\epsilon(M^\epsilon n)\), uniformly in \(h\), and therefore cost \(O_\epsilon(M^\epsilon n^5)\) over the original ordered octuples if such an exact carrier is supplied at this causal freeze. The transverse mark is still attached only as a divisor of the actual nonzero cross-level. Neither a modular slope nor a half-label equation only modulo a native prime meets these hypotheses.

## 1. Pure cubic: every homogeneous center-star slope

Let \(\kappa=0\). Any nonzero bounded-degree homogeneous binary polynomial relation in \((j,k)\) restricts the live points to finitely many rational lines \(k=(a/b)j\), \(a/b\ne0,1\); axes and \(j=k\) would identify two original roots. The integer slope is primitive and \(|a|,|b|\ll M\) on any live line even if the supplied polynomial had unbounded coefficient height. Put \((j,k)=(b\ell,a\ell)\) and choose the actual fourth root \(V\) in \(n\) ways. Then
\[
 {\cal H}_{a,b}(X,\ell)
  =X^3-(X-b\ell)^3-(X-a\ell)^3=h-V^3.
\tag{1}
\]
The binary cubic is nonzero and not a constant times the cube of a linear form. After normalizing its \(X^3\) coefficient to \(-1\), the \(X^2\ell\) coefficient would force cube root shift \(a+b\); the \(X\ell^2\) coefficient then forces \((a+b)^2=a^2+b^2\), impossible since \(ab\ne0\).

For \(h-V^3\ne0\), there are \(O_\epsilon(M^\epsilon)\) integer possibilities in polynomial-height boxes. When the binary form is reducible over \(\mathbf Q\), use its primitive integral linear factor: its value divides the fixed nonzero target after fixing the form content. On each of these affine lines the homogeneous complementary quadratic specializes to a nonconstant polynomial: otherwise, because the known linear factor value is nonzero, the quadratic would be proportional to its square and the form a pure cube. If the binary form is irreducible, let \(c\ne0\) be its leading \(X^3\) coefficient and \(\alpha\) an algebraic integer obtained by multiplying a root of \({\cal H}_{a,b}(T,1)\) by \(c\). Then \(N(cX-\alpha\ell)=c^2(h-V^3)\). The polynomial-height nonzero norm has divisor-many ideals in a field of fixed degree three; generators differ by units. All their embeddings have polynomial height, and the nonzero norm bounds all inverse embedding magnitudes by polynomial height as well. Unit logarithms so constrained lie in an \(O(\log M)\) box and are separated uniformly up to roots of unity: for degree at most three the algebraic integers with all absolute conjugates at most 2 form a finite set (bound their integral coefficients), and Kronecker's theorem handles the zero-log kernel. Thus each ideal gives only a polylogarithmic number of live generators.

If \(h=V^3\) there is at most one \(V\), and (1) is a union of finitely many homogeneous lines. On a live line \(X\) is not identically zero and fixes \(\ell\), so at most \(O(n)\) actual roots. This proves the asserted bound for any bounded menu of genuinely homogeneous star slopes.

## 2. All cubics: fixed ordinary sum or difference of the star gaps

If \(j-k\) is fixed then \(Y-Z\) is fixed. Choose \(Y\) and recover \(Z\), then the true positive pair has a fixed nonzero cubic sum and divisor-many completions.

If \(j+k=c\) is fixed, the ordinary sum of the two true negative roots is \(S=Y+Z=2X-c\ne0\). Use
\[
 P(Y)+P(Z)=S(S^2-3YZ+\kappa).
\]
For fixed \(V\), multiplying by eight and reducing the level equation modulo \(S\) shows
\[
 S\mid 8(P(V)-h)+c^3+4\kappa c ,
\tag{2}
\]
since \(2X=S+c\). For all but \(O_P(1)\) choices of \(V\), the right side is nonzero; it has polynomial height, so it gives divisor-many \(S\), determining \(X\), and then the exact negative pair sum and product determine \(Y,Z\). For the exceptional \(V\)'s choose \(X\) in \(n\) ways and use the same exact pair recovery. This includes all heights and arbitrary fixed \(c\).

The proof does not cover a general affine two-coefficient star line or a general star curve. In particular the [arbitrary disjoint two-chord displacement curve estimate](support-true-four-displacement-hypersurface-cut.md) cannot be applied directly to \((j,k)\), because one physical endpoint is shared. The still-missing statement at the real two-port frontier is a supplier of suitably **exact** physical carriers on the original weighted inventory.
