# A07 — exact two-frequency switching operator is bounded-degree

**Status: PROVED.**  Retaining the exact ordinary-sum switching frequency
turns the fixed-level switching relation into a bounded-degree operator.
The estimate is phase-blind: arbitrary unit complex phases on the switching
edges do not enlarge the norm.

Work in the eventual one-sign depressed coordinate
\[
f(u)=u^3+\kappa u.
\]

For an ordered same-sign pair \(U=(x,w)\), define
\[
s(U)=x+w,\qquad T(U)=f(x)+f(w).
\]

For a fixed nonzero scalar level \(t\), a record is
\[
r=(U,V),\qquad T(U)-T(V)=t.
\]

Fix exact integers
\[
\delta,\alpha.
\]

## 1. Pair-level exact \((\delta,\alpha)\) graph has constant degree

Put an edge
\[
U_0\to U_1
\]
when
\[
T(U_1)-T(U_0)=\delta,
\qquad
s(U_1)-s(U_0)=\alpha.
\tag{1}
\]

For a fixed source \(U_0\), both
\[
s_1=s(U_0)+\alpha,\qquad
T_1=T(U_0)+\delta
\]
are prescribed.

On the one-sign tail \(s_1\ne0\).  Writing \(d_1=x_1-w_1\),
\[
4T_1
=
s_1(s_1^2+3d_1^2+4\kappa).
\tag{2}
\]
Thus \(d_1^2\) is prescribed, and there are at most two ordered target
pairs \(U_1\).

The same argument backwards gives indegree at most two.

Hence any matrix \(K_{\delta,\alpha}\) supported on (1), with arbitrary
entries satisfying
\[
|K_{\delta,\alpha}(U_0,U_1)|\le1,
\]
obeys by the Schur test
\[
\boxed{
\|K_{\delta,\alpha}\|_{\ell^2\to\ell^2}\le2.
}
\tag{3}
\]

The original fixed cubic before depression has one possible reflection
sum where the quadratic coefficient in \(P(x)+P(s-x)\) vanishes.  In the
integral depressed coordinate this is exactly \(s=0\), absent on the
eventual one-sign tail.  The fixed \(O_P(1)\) initial roots are handled
separately at target cost.

## 2. Fixed-level record switching has subpower degree

Now let \(\mathcal E_t\) be any marked family of records on the fixed
level \(t\).

Join
\[
r_0=(U_0,V_0)\to r_1=(U_1,V_1)
\]
when the outer pair satisfies (1).

For fixed \(r_0\), Section 1 leaves at most two \(U_1\)'s.  For each,
the fixed scalar level forces
\[
T(V_1)=T(U_1)-t=T(V_0)+\delta.
\tag{4}
\]

The binary same-sign cubic-sum factorization
\[
f(y)+f(z)
=
(y+z)(y^2-yz+z^2+\kappa)
\]
gives only \(M^{o(1)}\) actual ordered representations of the prescribed
value in (4).

Therefore the record switching graph has
\[
d_{\rm out},d_{\rm in}\ll M^\eta.
\]
Consequently every matrix on this support with entries of modulus at most
one satisfies
\[
\boxed{
\|{\mathcal K}_{t;\delta,\alpha}\|_{\ell^2(\mathcal E_t)\to
\ell^2(\mathcal E_t)}
\ll M^\eta.
}
\tag{5}
\]

## 3. Arbitrary centered / character phases are free once both exact
frequencies are fixed

For two records define the centered label
\[
W_\square(r_0,r_1).
\]
Let \(\omega\) be **any** function of the switching pair with
\[
|\omega(r_0,r_1)|\le1.
\]
For example,
\[
\omega=\chi(W_\square\bmod p)
\]
for any multiplicative character at any auxiliary prime \(p\), or any
unit phase coming from the true conditional first-prime weights.

Multiplying the matrix entries in (5) by \(\omega\) changes neither the
support nor the Schur row/column sums.  Hence
\[
\boxed{
\|{\mathcal K}_{t;\delta,\alpha}^{\,\omega}\|
\ll M^\eta.
}
\tag{6}
\]

No Weil estimate, finite-field incidence theorem, or condition \(p\mid t\)
is required for (6).

## 4. Comparison with the one-frequency operator

A01's finite-field fixed-\(\delta\) character operator has norm
\[
O(\sqrt p)
\]
after exploiting the derivative-potential code.

Equation (6) shows exactly where that square-root loss lives from the
integer fixed-level viewpoint: it is the coherent sum over the forgotten
ordinary switching frequencies \(\alpha\).

Once \(\alpha\) is kept exact, the switching operator is already
bounded-degree before any character cancellation.

Thus a signed argument that can preserve both real frequencies
\[
(\delta,\alpha)
\]
through Fourier orthogonality gains the entire \(\sqrt p\asymp n\) factor
relative to the one-frequency operator at the critical first-prime scale
\(p\asymp n^2\).

## 5. Why this does not automatically solve the positive fixed-level count

The original scalar problem has direct Fourier orthogonality in the cubic
frequency \(\delta\), but not automatically in the ordinary frequency
\(\alpha\).  Summing the operators (5) coherently over all \(\alpha\) can
recover a large norm: they act as translations between ordinary-sum
fibres.

So the remaining signed question is now precise:

> can the broad ordinary-defect / two-phase structure already present in
> the high branch be used to retain exact \(\alpha\)-orthogonality instead
> of evaluating the ordinary frequency at zero?

For the all-positive A07 count, (5) is a structural operator theorem, not
by itself a cardinality bound.

## 6. Interface with the preceding A07 code

The subpower exact fibre
\[
N_t(\delta,W_\square,\alpha)\ll M^\eta
\]
proved in
\`a07-two-frequency-centered-code.md\`
is the counting shadow of (5)--(6).

The operator formulation is stronger because it remains valid for arbitrary
complex switching weights and arbitrary unit centered phases.  It is
therefore the preferred interface to A01/A02 if the second exact real
frequency can be preserved.
