# Adversarial verifier — the fixed-outer Jacobian has no universal right factor

**Audited main:** the exceptional-outer two-sided-factor split introduced at main commit \`e74b29294f14c6b99d40e23010e06b4264761d5a\`.

**Status:** PROVED symbolic elimination of branch (U), outside a fixed finite bad-prime set.  The surviving dense exceptional-outer branch is therefore genuinely the two-sided modular-curve branch.  Scalar eighth remains OPEN at paying/exactifying that branch.

Main's latest algebraic split starts with one nonzero center coefficient
\[
F(\ell;r)=F(A,V;B,W)
\]
of the denominator-cleared fixed-outer center Jacobian and proves:

\[
\boxed{
\text{either a universal right factor }g(B,W)
\quad\text{or}\quad
\text{a rich left curve and a rich right curve}.
}
\]

The universal-factor escape can be removed for the actual cubic center map.

---

## 1. Use one explicit center coefficient

Let
\[
\mathcal F_\kappa
=
\det(\nabla C,R_Z,R_Q)
\]
be the denominator-cleared Jacobian numerator for the genuine fixed-outer map
\[
(X,j_1,j_2)\longmapsto(C,Z,Q)
\]
with left target chord \((A,V)\) and right target chord \((B,W)\).

For the sparse exact audit it is convenient to use the unreduced rational presentations of \(Z\) and \(Q\).  If a numerator/denominator pair is multiplied by a common polynomial \(u\), then
\[
(uD)\nabla(uN)-(uN)\nabla(uD)
=
u^2(D\nabla N-N\nabla D).
\]
Hence the unreduced cleared determinant is only a polynomial multiple of a reduced one.  Proving that the unreduced determinant has no one-port factor is therefore stronger.

Take the center monomial
\[
\boxed{
X^{11}j_1^3j_2^4
}
\]
and define
\[
H_\kappa(A,V;B,W)
=
[X^{11}j_1^3j_2^4]\mathcal F_\kappa.
\tag{1}
\]

The exact sparse expansion shows \(H_\kappa\not\equiv0\) in both cubic normal forms needed below.

---

## 2. Pure cube: two left specializations are coprime on the right

For
\[
\kappa=0
\]
specialize the genuine nonzero target chords to
\[
(A,V)=(11,7),
\qquad
(A,V)=(13,9).
\]

After removing the scalar content \(24\), put
\[
H_1(B,W)=H_0(11,7;B,W)/24,
\]
\[
H_2(B,W)=H_0(13,9;B,W)/24.
\]

Both have
\[
\deg_B=11,\qquad \deg_W=8,
\]
and each has exactly \(76\) nonzero terms.

Exact multivariate Euclid gives
\[
\boxed{
\gcd_{\mathbf Q[B,W]}(H_1,H_2)=1.
}
\tag{2}
\]

Moreover their \(W\)-resultant is a nonzero polynomial in \(B\):
\[
\deg_B\operatorname{Res}_W(H_1,H_2)=104,
\]
with \(103\) nonzero coefficients.  The gcd of those integer coefficients is
\[
1371059415023616
=
2^{17}3^{21}.
\tag{3}
\]

A possible common factor depending only on \(B\) is separately excluded by the \(W^8\) coefficient pair.  Its exact \(B\)-resultant is
\[
\boxed{
27650959966705906056304841779044864\ne0.
}
\tag{4}
\]

Thus outside the finite set of primes dividing (3), (4), and the standard denominator constants, the two reductions have no common nonconstant right factor over the algebraic closure.

---

## 3. Nonzero depressed coefficient: the same coefficient is coprime

For the normalized nonzero form
\[
\kappa=1
\]
use the same two left chords.

The two primitive right polynomials now have \(78\) terms each and again
\[
\deg_B=11,\qquad\deg_W=8.
\]

Exact computation gives
\[
\boxed{
\gcd_{\mathbf Q[B,W]}
\bigl(
H_1(11,7;B,W),
H_1(13,9;B,W)
\bigr)
=1.
}
\tag{5}
\]

The \(W\)-resultant has degree \(104\), \(105\) nonzero coefficients, and coefficient content
\[
\boxed{
67108864=2^{26}.
}
\tag{6}
\]

The exact \(B\)-resultant of the two \(W^8\) coefficients is
\[
\boxed{
25110614742359843856248093556769536\ne0.
}
\tag{7}
\]

So again only a fixed finite set of primes can acquire a common right factor after reduction.

---

## 4. All fixed nonzero \(\kappa\) follow by scaling

Let
\[
\kappa\ne0
\]
and work over the algebraic closure.  Choose
\[
\lambda^2=\kappa.
\]

The depressed cubic obeys
\[
P_\kappa(\lambda z)
=
\lambda^3 P_1(z).
\]

Under simultaneous scaling of every root/chord coordinate by \(\lambda\),

- \(C\) scales by \(\lambda^3\);
- \(Z\) scales by \(\lambda^3\);
- \(Q\) is scale invariant.

For the unreduced cleared rows used above,

- \(\nabla C\) scales by \(\lambda^2\);
- \(R_Z\) scales by \(\lambda^6\);
- \(R_Q\) scales by \(\lambda^{23}\).

Hence
\[
\mathcal F_\kappa(\lambda\mathbf x)
=
\lambda^{31}\mathcal F_1(\mathbf x).
\tag{8}
\]

Since the center monomial in (1) has total degree \(18\),
\[
H_\kappa(\lambda A,\lambda V;\lambda B,\lambda W)
=
\lambda^{13}H_1(A,V;B,W).
\tag{9}
\]

Therefore a universal right factor for \(H_\kappa\) would scale to a universal right factor for \(H_1\), contradicting (5).

This proves the characteristic-zero statement for every fixed nonzero depressed cubic.

Modulo a sufficiently large good prime with \(\kappa\not\equiv0\), the same scaling is available over \(\overline{\mathbf F}_p\).  The explicit \(\kappa=1\) resultant certificate shows that only finitely many additional primes need be excluded.  The pure-cube case is already covered separately by (2)--(4).

---

## 5. Consequence for the main exceptional-outer split

Suppose an irreducible right curve
\[
\Gamma=\{g(B,W)=0\}
\]
is a component of the selected critical specialization for **every** left target chord.

Then \(g\) divides every left specialization of \(H_\kappa\).  In particular it divides the two specializations used above.

Equations (2) and (5) rule this out on every sufficiently large good prime.

Hence main's branch (U) disappears:

\[
\boxed{
\text{dense exceptional-outer branch}
\Longrightarrow
\text{rich bounded-degree left modular curve}
+
\text{rich bounded-degree right modular curve}.
}
\tag{10}
\]

There is no universal one-sided escape.

The symmetric statement after swapping physical ports follows by the same argument / port symmetry.

---

## 6. What this does not close

Equation (10) is still a **one-prime finite-field** conclusion.

The verifier has separately shown:

- one-prime rich modular curves do not automatically exactify;
- root privacy and broad score rows do not by themselves pay a rich bounded-degree curve;
- attached native primes cannot repeatedly probe one fixed exact-level book;
- coefficient-free cross-prime determinant exactification works if a genuinely common physical point set is supplied across independent primes.

So removing branch (U) sharpens the frontier but does not solve the remaining two-sided modular factor.

The live alternatives are:

1. a direct one-prime weighted incidence theorem using the special Jacobian equations and the fixed-level two-port provenance;
2. an independent-probe/common-carrier theorem feeding the cross-prime determinant exactifier.

---

## 7. Exact regression

The durable exact replay is

\[
\texttt{experiments/adversarial\_verifier\_universal\_right\_factor.py}.
\]

It reconstructs the cleared Jacobian sparsely from the literal \(C,Z,Q\) formulas, extracts (1), and checks both \(\kappa=0\) and \(\kappa=1\):

- primitive contents \(24\);
- multivariate gcd \(1\);
- degree-\(104\) nonzero \(W\)-resultants;
- the exact resultant contents (3), (6);
- the nonzero vertical-factor certificates (4), (7).

Local exact replay: PASS.

**Verifier outcome:** the universal-right-factor branch is closed; the two-sided modular-curve branch survives.
