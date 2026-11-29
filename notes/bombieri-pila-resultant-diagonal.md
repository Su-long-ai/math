# Bombieri--Pila bound for the fixed-resultant diagonal

This note gives a rigorous partial improvement for the diagonal where both the cubic defect and the four-cross-difference resultant are fixed.

## 1. Resultant curve

For one nondegenerate four-point block define
\[
h=(a+b)-(c+d),\qquad
q=(a^2+b^2)-(c^2+d^2),
\]
\[
\ell=(a^3+b^3)-(c^3+d^3),\qquad
R=(a-c)(a-d)(b-c)(b-d).
\]

The exact identity proved in \`four-point-cubic-resultant.md\` is
\[
h^4+3q^2-4h\ell=12R.
\]

Thus for fixed integers \((\ell,R)\), every admissible pair \((h,q)\) lies on
\[
\boxed{
F_{\ell,R}(h,q)
=
h^4+3q^2-4\ell h-12R=0.
}
\tag{1}
\]

For endpoints in \([1,M]\),
\[
|h|\le 2M,\qquad |q|\le 2M^2.
\]

## 2. Absolute irreducibility in the nonzero branch

View (1) as a quadratic polynomial in \(q\):
\[
3q^2+g(h),
\qquad
g(h)=h^4-4\ell h-12R.
\]

Over \(\mathbb C[h]\), this polynomial is reducible only if \(g(h)\) is a square polynomial up to a nonzero constant.

Suppose
\[
g(h)=(h^2+\alpha h+\beta)^2
\]
after rescaling by a nonzero constant. Comparing the \(h^3\) coefficient forces
\[
\alpha=0,
\]
and comparing the \(h^2\) coefficient then forces
\[
\beta=0.
\]
The square therefore has no linear or constant term. Consequently a factorization can occur only in the exceptional case
\[
\ell=R=0.
\]

Hence whenever
\[
(\ell,R)\ne(0,0),
\]
and in particular on the recovered nonzero cubic branch \(\ell\ne0\), the affine plane quartic \(F_{\ell,R}=0\) is absolutely irreducible.

## 3. Bombieri--Pila

Bombieri--Pila/Pila gives, uniformly in the coefficients, for an absolutely irreducible plane curve of degree \(d\),
\[
\#\bigl(C(\mathbb Z)\cap[-B,B]^2\bigr)
\ll_{d,\varepsilon} B^{1/d+\varepsilon}.
\]

Take \(d=4\). Our anisotropic box
\[
|h|\le2M,\qquad |q|\le2M^2
\]
is contained in a square of side \(O(M^2)\). Therefore
\[
\boxed{
\#\{(h,q)\in\mathbb Z^2:F_{\ell,R}(h,q)=0,\ |h|\le2M,\ |q|\le2M^2\}
\ll_\varepsilon M^{1/2+\varepsilon}.
}
\tag{2}
\]

This saves a square root over the ambient \(O(M)\) enumeration of \(h\).

## 4. Returning to endpoint blocks

For fixed \((h,q,\ell)\) with \(hR\ne0\), the resultant factorization lemma gives
\[
\#\{(a,b,c,d)\in[1,M]^4:\text{these defects are }(h,q,\ell)\}
\ll_\varepsilon M^\varepsilon.
\]

Combining with (2),
\[
\boxed{
\#\{(a,b,c,d)\in[1,M]^4:
\ell(a,b;c,d)=\ell,\ R(a,b;c,d)=R\}
\ll_\varepsilon M^{1/2+\varepsilon}
}
\tag{3}
\]
on the nonzero/nondegenerate branch, after absorbing divisor losses into \(\varepsilon\).

The same bound holds a fortiori after restricting endpoints to an arbitrary subset \(A\subseteq[1,M]\).

## 5. Why this matters for the recovered square-sieve diagonal

The previous research checkpoint reported a surviving square-sieve diagonal \`u=v\` after the six-full-length-chord reduction. Its exact private variable definition has not yet been recovered.

If \`u=v\` is equivalent (or reducible) to equality of the resultant invariant \(R\) while the cubic defect \(\ell\) is already fixed on the relevant fiber, then (3) gives a ready-made
\[
M^{1/2+\varepsilon}
\]
diagonal bound.

This is substantially stronger than the previously available \(O(M)\) ambient bound and is therefore worth testing against the exact \`#5737\` bookkeeping.

The implication to the final Goldbach exponent is **conditional on that variable identification**; (2)--(3) themselves are unconditional.

## Reference

J. Pila, *Density of integer points on plane algebraic curves*, International Mathematics Research Notices (1996). For an absolutely irreducible degree-\(d\) plane curve in a square of side \(N\), Pila gives
\[
O_d\!\left(N^{1/d}(\log N)^{O_d(1)}\right),
\]
which is more than enough for (2).
