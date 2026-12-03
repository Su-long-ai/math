# Main integrator — a popular exceptional-outer component forces a two-sided modular algebraic factor

**Status: PROVED algebraic strengthening of the A5 exceptional-outer incidence branch. Scalar eighth remains OPEN at exactification / cross-prime charging.**

Start from the fixed nonzero bounded-degree relation
\[
F(\ell;r)=F(A,V;B,W)
\]
over one good finite field, with left and right target-chord variables
\[
\ell=(A,V),\qquad r=(B,W).
\]

The A5 incidence dichotomy shows that an unpayable dense identically-critical outer branch produces an irreducible bounded-degree right curve \(\Gamma\) which

- contains many actual right target chords; and
- is an irreducible component of \(F_\ell(r)=0\) for many actual left target chords \(\ell\).

The second condition already forces algebraic structure on the left set.

## 1. Divisibility by one fixed component is a bounded-degree condition in the left variables

Let \(g(r)\) be an irreducible defining polynomial of \(\Gamma\), with
\[
\deg g\le D.
\]
Consider the finite-dimensional vector space
\[
V_D=\{\text{polynomials in }r_1,r_2\text{ of degree}\le D\}.
\]
Modulo the principal ideal \((g)\), the image
\[
V_D/(V_D\cap(g))
\]
is finite-dimensional with dimension bounded only by \(D\). Choose fixed linear functionals
\[
\lambda_1,\ldots,\lambda_m
\]
on \(V_D\) whose common kernel is exactly
\[
V_D\cap(g).
\]

For each left variable \(\ell\), the polynomial \(F_\ell(r)\) lies in \(V_D\). Therefore
\[
g\mid F_\ell
\quad\Longleftrightarrow\quad
\lambda_j(F_\ell)=0\ \text{for every }j.
\tag{1}
\]

Each coefficient of \(F_\ell\) is a polynomial of bounded degree in \(\ell\). Hence every
\[
H_j(\ell):=\lambda_j(F_\ell)
\tag{2}
\]
is a bounded-degree polynomial in the two left chord coordinates.

Thus the shared-component locus
\[
L_\Gamma:=\{\ell:g\mid F_\ell\}
\tag{3}
\]
is a fixed bounded-complexity algebraic subset of the left chord plane.

## 2. Either a left curve, or a universal right factor

If at least one \(H_j\) in (2) is nonzero, then
\[
\boxed{
L_\Gamma\subseteq\{H_j=0\}
}
\tag{4}
\]
for one nonzero bounded-degree plane polynomial. Hence all left chords whose specialization contains \(\Gamma\) lie on a bounded-degree left curve (possibly a finite subset after further intersections).

If every \(H_j\equiv0\), then
\[
g(r)\mid F(\ell;r)
\]
for every left specialization. Equivalently, \(g\) is a **universal right factor** of the four-variable polynomial \(F\) over the algebraic closure.

So there is an exact dichotomy:
\[
\boxed{
\begin{array}{ll}
\textbf{(U)}&g(r)\text{ is a universal bounded-degree right factor of }F;\\[1mm]
\textbf{(C)}&L_\Gamma\text{ lies on a bounded-degree left algebraic curve.}
\end{array}
}
\tag{5}
\]

## 3. Apply to the dense A5 branch

In A5 branch (P), one right curve \(\Gamma\) satisfies
\[
m_\Gamma\gg_D\delta^3K,
\qquad
t_\Gamma\gg_D\delta^2K.
\]
The \(t_\Gamma\) left specializations all belong to \(L_\Gamma\). Therefore branch (P) strengthens to:

\[
\boxed{
\begin{array}{l}
\text{either }F\text{ has a universal one-sided algebraic factor,}\[1mm]
\text{or there are bounded-degree curves }\Lambda_L,\Gamma_R\text{ with}\\
|L\cap\Lambda_L|\gg_D\delta^2K,\qquad
|R\cap\Gamma_R|\gg_D\delta^3K.
\end{array}
}
\tag{6}
\]

At the exponent form \(\delta=K^{-\eta}\), this gives
\[
|L\cap\Lambda_L|\ge K^{1-2\eta-o(1)},
\qquad
|R\cap\Gamma_R|\ge K^{1-3\eta-o(1)}.
\tag{7}
\]
For every fixed \(\eta<1/6\), both are above the square-root scale.

Thus the non-vertical unpayable exceptional-outer branch is genuinely a **two-sided low-dimensional modular Cartesian factor**.

## 4. Universal-factor branch is even more rigid

If \(g(r)\) universally divides \(F(\ell;r)\), then the chosen universal Jacobian coefficient itself contains a factor depending only on the right target chord.

This is not a generic incidence phenomenon. It is an algebraic factorization of the fixed polynomial coming from the physical Jacobian formula and can be audited once for the fixed cubic.

After swapping the two physical ports, an analogous universal left factor is the only symmetric one-sided escape.

Therefore a future symbolic factor audit of the actual coefficient polynomial can remove branch (U) completely if no such one-port factor exists.

## 5. What is not yet proved

The curves in (6) are modular curves at the current good prime. This note does **not** lift them to characteristic zero.

Consequently the exact cross-prime carrier theorem still cannot be cited from one prime alone.

The remaining arithmetic question is now narrower:
\[
\boxed{
\text{can a synchronized physical book carry above-square-root subsets on}
\text{ two bounded-degree modular chord curves at the same prime,}
}
\]
or can repeated prime/strip information exactify or charge that two-sided factor?

**Main theorem remains open.**