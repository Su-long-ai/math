# C02 checkpoint — a modular dual-hyperbola path has two independent exact lift carries

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** CORRECTED exact-lift refinement of the root-private fixed-\((\tau,c)\) path. Scalar eighth remains OPEN.

> **Correction to the first version.**
>
> The four-state label
> \[
> c=(A'-A)(B'-B)
> \]
> is a residue modulo \(p\).  A02's fibre theorem
> \[
> N_t(\Delta T,W_\square)\ll n^{1+o(1)}
> \]
> fixes the **exact integer** centered product \(W_\square\), not merely
> \(W_\square\bmod p\).  Therefore fixing the outer-shift carry alone is not
> enough to invoke that theorem.  One must retain a second exact carry for
> the centered product as well.

C02's root-private transversal checkpoint shows that a high fixed modular
four-state label
\[
(\tau,c)\in\mathbf F_p\times\mathbf F_p^\times
\]
forms a physical path
\[
q_0,q_1,\ldots,q_\ell
\]
with
\[
C_{i+1}-C_i=\tau,
\qquad
(A_{i+1}-A_i)(B_{i+1}-B_i)=c
\quad\text{in }\mathbf F_p.
\tag{1}
\]

Every path edge in fact carries **two exact integer lift coordinates**:

1. an exact pair-score shift carry \(\lambda_i\);
2. an exact centered-product carry \(\mu_i\).

Once both are fixed, A02's exact
\((t,\Delta T,W_\square)\) theorem applies.

Thus the residual hidden by modular folding is two-dimensional:
\[
\boxed{
(\lambda_i,\mu_i).
}
\]

Only the first coordinate is presently backed by an existing real Fourier
variable.  The second is still folded by the physical Mellin transform
modulo \(p\).

---

## 1. Exact outer pair-score shift carry

For every physical record \(q_i\), let
\[
S_i=T(U_i)\in\mathbf Z
\]
be the exact integer score of its first alternate pair.

Choose the standard representative
\[
\bar C_i\in[0,p-1]
\]
of its residue plane and write
\[
\boxed{
S_i=\bar C_i+pk_i.
}
\tag{2}
\]

Let
\[
\bar\tau\in\{1,\ldots,p-1\}
\]
represent the live modular shift \(\tau\ne0\).

There is a deterministic wrap integer
\[
\epsilon_i\in\{-1,0,1\}
\]
such that
\[
\bar C_{i+1}-\bar C_i
=
\bar\tau-p\epsilon_i.
\]

Hence
\[
\boxed{
\Delta T_i
=
S_{i+1}-S_i
=
\bar\tau+p\lambda_i,
\qquad
\lambda_i=k_{i+1}-k_i-\epsilon_i.
}
\tag{3}
\]

Because
\[
0<\bar\tau<p,
\]
the exact shift in (3) is automatically nonzero for every integer
\(\lambda_i\).

The same exact shift occurs on the second alternate pair because every
record has the common exact level \(t\):
\[
T(V_{i+1})-T(V_i)=\Delta T_i.
\tag{4}
\]

---

## 2. Exact centered-product carry

Let the exact integer potential differences be
\[
\Xi_i
=
\Phi(U_{i+1})-\Phi(U_i),
\qquad
Z_i
=
\Phi(V_{i+1})-\Phi(V_i).
\]

Their residues modulo \(p\) are
\[
A_{i+1}-A_i,\qquad B_{i+1}-B_i.
\]

Define the exact centered product
\[
\boxed{
W_i=-\Xi_iZ_i\in\mathbf Z.
}
\tag{5}
\]

The modular four-state condition (1) says only
\[
W_i\equiv-c\pmod p.
\tag{6}
\]

Choose the standard residue representative
\[
\bar w\in[0,p-1]
\]
of \(-c\).  Then
\[
\boxed{
W_i=\bar w+p\mu_i
}
\tag{7}
\]
for an exact integer centered-product carry
\[
\mu_i\in\mathbf Z.
\]

This is the second hidden lift coordinate.

---

## 3. Exact A02 fibre applies only after both carries are fixed

A02 proves that for
\[
t\ne0,\qquad
\Delta T\ne0,\qquad
W_\square\ne0,
\]
the number of ordered same-level physical record pairs with these exact
integer labels is
\[
\boxed{
N_t(\Delta T,W_\square)
\ll M^{o(1)}n.
}
\tag{8}
\]

For one modular path edge, fixing
\[
(\lambda_i,\mu_i)=(\lambda,\mu)
\]
fixes
\[
\Delta T=\bar\tau+p\lambda,
\qquad
W_\square=\bar w+p\mu.
\]

The exact shift is automatically nonzero.

If
\[
W_\square=0,
\]
then
\[
\bar w+p\mu=0.
\]
Since \(c\ne0\bmod p\), one has \(\bar w\ne0\), so this is impossible for
integer \(\mu\).

Hence every live modular edge lies in the nonzero exact branch, and
\[
\boxed{
\#\{\text{path edges with one fixed }(\lambda,\mu)\}
\le
M^{o(1)}n.
}
\tag{9}
\]

Equation (9), not a fixed-\(\lambda\) bound alone, is the correct exact-fibre
consequence.

---

## 4. Two-carry richness/frozenness

Let
\[
\Gamma
=
\{(\lambda_i,\mu_i):0\le i<\ell\}
\]
be the exact lift-pair support of one modular path.

For any threshold \(R\ge1\), either

1. **two-carry rich:**
   \[
   |\Gamma|\ge R;
   \]
   or
2. **two-carry frozen:** one exact pair
   \[
   (\lambda,\mu)
   \]
   occurs on at least
   \[
   \boxed{
   \ell/R
   }
   \tag{10}
   \]
   path edges.

In the frozen branch, (9) gives
\[
\ell/R\le M^{o(1)}n.
\tag{11}
\]

This is the legitimate version of the earlier carry-frozen conclusion.

---

## 5. Spectral asymmetry between the two carries

The exact pair-score shift
\[
\Delta T\in\mathbf Z
\]
is already a genuine Fourier frequency in the signed A01/A02 factorization.

Thus distinct \(\lambda\)'s can be made orthogonal **before** reducing
\(\Delta T\) modulo \(p\).

By contrast the physical centered coordinate is currently diagonalized by
one multiplicative character of
\[
W_\square\bmod p.
\]
That transform does not distinguish
\[
W_\square=\bar w+p\mu
\]
for different integers \(\mu\).

Therefore:

\[
\boxed{
\text{exact-\(\lambda\) spread is presently spectral;}
\qquad
\text{exact-\(\mu\) spread is presently only structural.}
}
\tag{12}
\]

No independent integer Fourier transform in \(\mu\) may be inserted for
free.

---

## 6. Correct remaining branches

The modular fixed-\((\tau,c)\) path now splits into three genuinely
different mechanisms.

### A. Outer-shift-carry rich

Many distinct
\[
\lambda
\]
values occur.

This spread is visible to the existing real Fourier variable and should be
spent before modular folding.

### B. Outer-shift carry frozen, centered-product carry rich

One \(\lambda\) dominates, but many
\[
\mu
\]
values occur.

A02's exact fibre does **not** by itself create orthogonality here.  This is
a real remaining positive/inverse branch.

### C. Both carries frozen

One exact pair
\[
(\lambda,\mu)
\]
supports a large fraction of the modular path.

Then (9) gives the global linear cap
\[
n^{1+o(1)}
\]
for that exact triple
\[
(t,\Delta T,W_\square).
\]

This is compatible with known affine-matching obstructions and should not be
expected to become sublinear from fixed-fibre counting alone.

---

## 7. Relation to the internal fixed-\(t\) carry

Every vertex \(q_i\) already has its internal state carry
\[
k\leftrightarrow k-K,
\qquad
t=pK.
\]

The current path therefore has three distinct integer carry layers:

1. internal fixed-level carry \(K\);
2. outer exact score-shift carry \(\lambda_i\);
3. exact centered-product carry \(\mu_i\).

Only the first is fixed globally, while the second and third describe the
lift of the modular four-state path.

These must not be conflated.

---

## 8. Successor

Return to the signed fixed-level expansion **before** the outer exact shift
is folded modulo \(p\).

For each modular
\[
(\tau,c),
\]
decompose by the spectral carry
\[
\lambda.
\]

The next quantitative target is
\[
\sum_\lambda
|\mathcal N_{\tau,c,\lambda}|^2
\]
with the original \(1/N_g\) weights, leaving the centered-product carry
\(\mu\) inside the coefficient Hilbert space.

If this gains a power, the remaining nonorthogonal obstruction is sharply
the branch in which many exact \(W_\square\)-lifts with the same residue
cohere at one exact \(\Delta T\).

That is the correct C02 handoff to the signed A01/A02 route.

No global STATUS.md or HANDOFF.md edit is made.
