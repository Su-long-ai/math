# C01 checkpoint — near-uniform hard levels give a genuine \(p^{-1}\)-scale delocalization of the actual two-port walk label

**Status: PROVED structural collision saving on the exact C02 two-port walk
object. Scalar eighth remains OPEN pending fourth-moment/operator placement.**

C08 checkpoint 28 explains why the previously proved clean-triangle
monodromy saving cannot be inserted directly into the two-port common-boundary
\(C_4\): the triangle and the two-port word are different multilinear
objects.

The compatible object is already present.  Every genuine two-port walk has

- an ordered graph boundary \((a,b)\);
- the genuine multilevel walk voltage \(Z\);
- the physical B09 quotient holonomy \(Q\).

This checkpoint proves the requested structural delocalization **on that
exact object**.

Let
\[
\mathcal W_{a,b,Z,Q}
\]
be the total unnormalized physical walk weight in one exact cell, with true
record masses
\[
m_R=\frac1{N_{g(R)}}.
\]
A walk through center \(r\) and outer records \(s,u\) has weight
\[
\boxed{
w(r;s,u)=m_r^2m_sm_u.
}
\tag{1}
\]

Put
\[
\mathcal P_{\rm walk}
=
\sum_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}.
\tag{2}
\]

Then on the cleaned live two-port carrier,
\[
\boxed{
\sum_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}^2
\le
M^{o(1)}J_t^2\,\mathcal P_{\rm walk},
}
\tag{3}
\]
where
\[
J_t=\sum_Rm_R^2.
\]

On the C08 near-uniform branch
\[
J_t\le n^\varepsilon\frac{D_t}{n^2},
\tag{4}
\]
and the hard-level Cartesian/two-port lower gives
\[
\mathcal P_{\rm walk}
\ge
M^{-o(1)}\frac{D_t^2}{n^2}.
\tag{5}
\]

Therefore
\[
\boxed{
\sum_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}^2
\le
n^{-2+2\varepsilon+o(1)}
\mathcal P_{\rm walk}^2.
}
\tag{6}
\]

Since
\[
p=n^{2+o(1)},
\]
this is a genuine
\[
\boxed{p^{-1+O(\varepsilon)+o(1)}}
\]
physical collision saving.

No Fourier transform is used in the proof.  The saving comes from the
constant physical fibre of the actual walk half-invariant and the broad hard
walk mass.  Hence it is not the projector-normalization factor rejected by
C08 checkpoint 26.

Most importantly, unlike the triangle theorem, (6) is typed on the **same
two-port walks and same ordered boundary** used by the C08 common-boundary
\(C_4\).

---

## 1. Fixed-center half-invariant fibre

C02 proves the exact theorem:

> fix one full center record \(r\), one ordered pair of distinct graph
> boundary roots \((a,b)\), and one live physical half-label
> \[
> (Z,Q).
> \]
> Then the target companion pair, and after restoring fixed-\(t\)
> provenance the full decorated outer-record pair \((s,u)\), has
> \(M^{o(1)}\) multiplicity.

Thus for every fixed
\[
(r,a,b,Z,Q)
\]
there are only
\[
M^{o(1)}
\]
decorated walks.

Let
\[
\beta_t=\max_Rm_R.
\]
Every one of those outer pairs has
\[
m_sm_u\le\beta_t^2.
\]

Therefore the contribution of one fixed center to one walk cell is
\[
\ll
M^{o(1)}m_r^2\beta_t^2.
\]

Sum over all center records:
\[
\boxed{
\mathcal W_{a,b,Z,Q}
\le
M^{o(1)}\beta_t^2J_t.
}
\tag{7}
\]

Since
\[
\beta_t^2\le\sum_Rm_R^2=J_t,
\]
we get the uniform physical cell bound
\[
\boxed{
\max_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}
\le
M^{o(1)}J_t^2.
}
\tag{8}
\]

No center-to-label copy map is introduced: centers are summed only after
applying the fixed-center physical fibre theorem.

---

## 2. Convert the cell maximum to collision energy

All cell masses are nonnegative, so
\[
\sum_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}^2
\le
\left(
\max_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}
\right)
\sum_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}.
\]

Using (2), (8),
\[
\boxed{
\sum_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}^2
\le
M^{o(1)}J_t^2\mathcal P_{\rm walk}.
}
\tag{9}
\]

This proves (3).

The argument is independent of the number of available \((Z,Q)\) values.
In particular it is not a support-count or a declaration that exact labels
are orthogonal.

---

## 3. Hard-level lower for the same walk mass

C04's row-normalized Cartesian amplification and C02's constant-loss port
split give, on the selected hard exact level,
\[
\mathcal P_{\rm cross}
\ge
M^{-o(1)}\frac{D_t^2}{n^2},
\]
and a fixed positive fraction is transported to genuine two-port walks with
the original weight
\[
m_r^2m_sm_u.
\]

After the already-separated shared-root/conflict lanes are paid, the live
two-port carrier therefore satisfies (5):
\[
\boxed{
\mathcal P_{\rm walk}
\ge
M^{-o(1)}\frac{D_t^2}{n^2}.
}
\tag{10}
\]

This is the same hard walk mass later used for the common-boundary
amplification.  No triangle/chord carrier is substituted for it.

---

## 4. Near-uniform branch

Assume C08's near-uniform record condition
\[
J_t
\le
n^\varepsilon\frac{D_t}{n^2}.
\]

Then
\[
J_t^2
\le
n^{2\varepsilon}\frac{D_t^2}{n^4}.
\]

Divide (9) by \(\mathcal P_{\rm walk}^2\) and use (10):
\[
\frac{
\sum_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}^2
}{
\mathcal P_{\rm walk}^2
}
\le
M^{o(1)}
\frac{J_t^2}{\mathcal P_{\rm walk}}
\le
n^{-2+2\varepsilon+o(1)}.
\]

This is (6).

At first-prime scale
\[
p=n^{2+o(1)},
\]
so the saving has exactly the structural size requested by C08 checkpoint 25.

---

## 5. Why this is not the triangle typing error

C08 checkpoint 28 rejects using a clean three-chord triangle inside the
two-port \(C_4\), because every natural triple of C4 chords repeats a common
boundary root.

Nothing like that happens here.

The cell
\[
(a,b,Z,Q)
\]
is literally a label of one original C02 two-port walk
\[
a\longrightarrow x\longrightarrow b.
\]

The collision on the left side of (6) pairs two **actual two-port walks**
having exactly the same

- ordered graph boundary \((a,b)\);
- voltage \(Z\);
- quotient holonomy \(Q\).

These are precisely the variables used by the later two-port matrix
factorization.  Thus (6) has no geometric realignment problem.

---

## 6. Why this is not projector double counting

By additive/multiplicative Plancherel,
\[
\sum_{a,b,Z,Q}\mathcal W_{a,b,Z,Q}^2
\]
may of course be represented as a normalized average of one-walk Fourier
coefficients.

But the factor
\[
n^{-2+2\varepsilon}
\]
in (6) was obtained **before** Fourier analysis from

1. the fixed-center physical fibre;
2. the actual hard walk mass;
3. the near-uniform \(J_t\) incidence scale.

So it remains a genuine structural inequality after all Fourier
normalizations are written in a common convention.

---

## 7. Exact remaining operator question

Equation (6) is the structural theorem requested in C08 checkpoint 28, but
one must not yet multiply it mechanically into
\[
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4.
\]

The fourth moment is a **relative-label autocorrelation** of two walks, not
the one-walk cell collision in (6).

The next exact task is therefore an operator inequality converting the
one-walk delocalization (6) into a fourth-moment gain without losing it to
the same-boundary convolution.

Equivalently, for
\[
T_{a,b}(\ell)
=
\mathcal W_{a,b,\ell},
\qquad
\ell=(Z,Q),
\]
the joint word mass is the group autocorrelation
\[
M(g)
=
\sum_{a,b}
\sum_\ell
T_{a,b}(\ell)T_{a,b}(g\ell).
\tag{11}
\]

We now know
\[
\sum_{a,b,\ell}T_{a,b}(\ell)^2
\le
n^{-2+2\varepsilon+o(1)}
\left(
\sum_{a,b,\ell}T_{a,b}(\ell)
\right)^2.
\tag{12}
\]

What remains is to exploit the **physical algebraic form** of the functions
\(T_{a,b}\) to improve
\[
\|M\|_2^2.
\]
A generic nonnegative function can saturate a translation-model obstruction,
so (12) alone is not enough; one must retain either the center-row geometry,
the exact branch-germ colour, or another physical non-coboundary constraint
inside the autocorrelation.

This is now the precise near-uniform operator successor.

No global STATUS.md or HANDOFF.md edit is made.
