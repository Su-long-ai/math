# B09/A02 moving denominator — exact scalar Fourier lift without freezing the denominator

**Status: PROVED exact phase-transfer and local operator interface. The unrestricted scalar eighth remains OPEN.**

This note isolates the literal moving-denominator phase in the A02 switching identity and
removes the denominator without freezing it, replacing variables, or changing the original
row weights.

The key point is that the A02 numerator is not merely close to the bare resultant. It is the
four-corner curl of an exact **single-edge scalar kernel** built from the original ordinary
pair sum and the original depressed-cubic pair score. That kernel is, after legal
row/column gauges, the complete two-dimensional Fourier matrix.

The remaining obstruction after this note is therefore a placement/fan-load problem:
the exact Fourier kernel must be inserted before the physical scalar source is atomwise
squared or split over outer anchors.

Throughout
\[
P(X)=X^3+\kappa X,
\qquad p>3,
\]
and all congruences are modulo the actual first prime \(p\).

## 1. Literal A02 rectangle and the original scalar score

Let
\[
U_i=(x_i,w_i),\qquad V_j=(y_j,z_j),\qquad i,j\in\{0,1\}.
\]
Write the genuine pair labels
\[
s(U)=x+w,\qquad S(V)=y+z,
\]
\[
T(U)=P(x)+P(w),\qquad H(V)=P(y)+P(z).
\]
For the edge \((U_i,V_j)\), put
\[
h_{ij}=s(U_i)-S(V_j),
\]
\[
q_{ij}=x_i^2+w_i^2-y_j^2-z_j^2,
\]
\[
\tau_{ij}=T(U_i)-H(V_j),
\]
and use the literal four-root resultant
\[
R_{ij}
=(x_i-y_j)(x_i-z_j)(w_i-y_j)(w_i-z_j).
\]

Orient the rectangle curl by
\[
\Delta_\square F
=F_{00}-F_{01}-F_{10}+F_{11}.
\]

Set
\[
a=s(U_1)-s(U_0),
\qquad
b=S(V_0)-S(V_1),
\]
and
\[
\alpha=T(U_1)-T(U_0),
\qquad
\beta=H(V_1)-H(V_0).
\]
The same-scalar-level A02 slice is exactly
\[
\alpha=\beta=:\Delta.
\]

For later comparison with the existing A02 notation also put
\[
c=Q(U_1)-Q(U_0),\qquad
d=Q(V_0)-Q(V_1),
\]
where \(Q(x,w)=x^2+w^2\).

## 2. The exact corrected edge phase is \(-2h\tau\)

The elementary four-root identity is
\[
12R
=h^4+3q^2-4h t_3,
\]
where \(t_3=x^3+w^3-y^3-z^3\).
Since the actual scalar score is
\[
\tau=t_3+\kappa h,
\]
this is equivalently
\[
\boxed{
12R
=h^4+3q^2+4\kappa h^2-4h\tau.
}
\tag{1}
\]

Define on **one physical edge**
\[
\boxed{
F_\kappa(U,V)
:=
6R(U,V)
-\frac12\left(h(U,V)^4+3q(U,V)^2+4\kappa h(U,V)^2\right).
}
\tag{2}
\]
Then (1) gives the exact scalar identity
\[
\boxed{
F_\kappa(U,V)=-2h(U,V)\tau(U,V).
}
\tag{3}
\]

No surrogate resultant, corrected discriminant, or auxiliary score has been introduced:
\(\tau\) is the original \(P\)-score of the record.

Taking the rectangle curl in (3) gives
\[
\boxed{
\Delta_\square F_\kappa
=2a\beta-2b\alpha.
}
\tag{4}
\]
In particular, on the same-level slice \(\alpha=\beta=\Delta\),
\[
\boxed{
\Delta_\square F_\kappa
=2(a-b)\Delta.
}
\tag{5}
\]

Thus the literal moving-denominator scalar frequency is already an exact edge-curl
identity.

## 3. Recovery of the A02 switching formula, including the depressed term

Let
\[
K_0(h,a,b)
=
6h^2+6h(a+b)+2a^2+3ab+2b^2.
\]
Direct finite differences give
\[
\Delta_\square h^4=2abK_0(h,a,b),
\]
\[
\Delta_\square q^2=2cd,
\]
and
\[
\Delta_\square h^2=2ab.
\]
Combining these with (2)--(4),
\[
\boxed{
6\Delta_\square R
=
ab\bigl(K_0(h,a,b)+4\kappa\bigr)
+2a\beta-2b\alpha
+3cd.
}
\tag{6}
\]
On the same-level slice this becomes
\[
\boxed{
6\Delta_\square R
=
ab\bigl(K_0(h,a,b)+4\kappa\bigr)
+2\Delta(a-b)
+3cd.
}
\tag{7}
\]

Therefore on the already-paid nonzero-denominator branch \(a-b\ne0\),
\[
\boxed{
\Delta
=
\frac{
6\Delta_\square R
-ab(K_0+4\kappa)
-3cd
}{
2(a-b)
}.
}
\tag{8}
\]
For \(\kappa=0\), this is exactly the existing A02 formula.

The point of (2)--(5) is that the full numerator in (8), including the correction
terms, is itself the curl of one true edge phase. It must not be replaced by the bare
resultant.

## 4. Exact two-dimensional Fourier synthesis of a moving quotient

Let
\[
A:=\Delta_\square F_\kappa,
\qquad
D:=2(a-b).
\]
On the live branch \(D\ne0\), equation (5) says \(A=D\Delta\).

For every nonzero scalar Fourier frequency \(\xi\in\mathbf F_p^\times\),
\[
\boxed{
1_{D\ne0}\,e_p\!\left(\xi\frac{A}{D}\right)
=
\frac1p
\sum_{\lambda\in\mathbf F_p^\times}
\sum_{\mu\in\mathbf F_p}
e_p\!\left(
\lambda A+\mu D-\frac{\mu\xi}{\lambda}
\right).
}
\tag{9}
\]

Proof: the two-dimensional Fourier coefficient of
\(1_{D\ne0}e_p(\xi A/D)\) at \((\lambda,\mu)\) is zero for
\(\lambda=0\), while for \(\lambda\ne0\) it equals
\[
p\,e_p(-\mu\xi/\lambda).
\]
Fourier inversion gives (9).

Crucially, the coefficient vector in (9) has squared mass
\[
\boxed{
\sum_{\lambda\ne0,\mu}\left|\frac1p\right|^2
=\frac{p-1}{p}<1.
}
\tag{10}
\]
So the moving denominator does **not** cost a factor equal to the number of
denominator values. There is no denominator menu and no direct sum over \(D\).

## 5. The denominator Fourier factor is a genuine vertex gauge

By definition,
\[
a-b
=
[s(U_1)-s(U_0)]
+[S(V_1)-S(V_0)].
\]
Hence
\[
e_p(\mu D)
=
e_p(2\mu s(U_1))
\overline{e_p(2\mu s(U_0))}
e_p(2\mu S(V_1))
\overline{e_p(2\mu S(V_0))}.
\tag{11}
\]

Thus the entire denominator dependence in (9) is a product of unit-modulus
phases attached to the four **actual pair vertices**. It neither duplicates a
physical coefficient nor changes any reciprocal row population.

This is stronger than freezing \(D\): \(D\) continues to move on every physical
rectangle, but its Fourier factor is norm-neutral.

## 6. Every numerator mode is the exact two-dimensional Fourier operator

For \(\lambda\ne0\), define the one-edge kernel
\[
K_\lambda(U,V)
=
e_p\!\left(\lambda F_\kappa(U,V)\right).
\tag{12}
\]
Then
\[
e_p(\lambda A)
=
K_\lambda(U_0,V_0)
\overline{K_\lambda(U_0,V_1)}
\overline{K_\lambda(U_1,V_0)}
K_\lambda(U_1,V_1).
\tag{13}
\]

Write
\[
X=s(U),\quad T=T(U),\qquad
Y=S(V),\quad S=H(V).
\]
From (3),
\[
F_\kappa=-2(X-Y)(T-S).
\]
Therefore
\[
K_\lambda(U,V)
=
e_p(-2\lambda XT)
e_p(-2\lambda YS)
e_p\!\left(2\lambda(XS+YT)\right).
\tag{14}
\]
The first two factors are legal row/column unitary gauges. The nonseparable
kernel is
\[
\boxed{
M_\lambda((X,T),(Y,S))
=
e_p\!\left(2\lambda(XS+YT)\right).
}
\tag{15}
\]

On the complete state plane \(\mathbf F_p^2\times\mathbf F_p^2\),
\[
M_\lambda M_\lambda^*=p^2 I,
\]
so
\[
\boxed{
\|M_\lambda\|_{2\to2}=p.
}
\tag{16}
\]
The same statement holds for Hilbert-valued coefficients because the operator
is \(M_\lambda\otimes I_\mathcal H\).

This is an additive operator bound for the **literal corrected A02 numerator**,
not for a surrogate bare resultant.

## 7. Physical pair fibres on the first-prime-cleaned branch

The existing A02 first-prime cleanup pays the branches where either physical
pair sum is zero modulo \(p\). On the retained branch
\[
X\ne0,\qquad Y\ne0.
\]

For a physical pair \(U=(x,w)\), fixing its true residue state
\[
(X,T)=(x+w,\ P(x)+P(w))
\]
with \(X\ne0\) fixes
\[
xw
=
\frac{X^3+\kappa X-T}{3X}.
\tag{17}
\]
Thus \(x,w\) are the roots of one quadratic and there are at most two ordered
residue pairs. The first-prime root cleanup is injective on physical roots, so
the same state has at most two actual ordered physical pairs.

The same holds on the \(V\)-side. Pulling (15) back to the actual cleaned
pair banks therefore costs at most the constant fibre factor:
\[
\boxed{
\|K_\lambda^{\rm phys}\|_{2\to2}\le 2p.
}
\tag{18}
\]

More importantly for the scalar problem, every residual label may remain in an
auxiliary Hilbert coordinate:
original row pair \((g,h)\), exact lifts, A02 code, B09 phase/color data,
endpoint provenance, and the original reciprocal factors. Since
\(K_\lambda\otimes I_\mathcal H\) has the same norm, none of these labels
has to be summed or frozen before (16).

In particular this argument never replaces
\[
\frac1{N_gN_h}
\]
by a crossed-row population. The original row weight may stay inside the
physical coefficient vector throughout.

## 8. Relation to the existing additive, Mellin and mixed bounds

### 8.1 Bare-resultant additive bound

The repository already proves an \(O(p)\) complete operator bound for every
nonzero additive frequency of the bare resultant.

That theorem cannot simply be quoted for (8), because
\[
ab(K_0+4\kappa)+3cd
\]
is not a row-plus-column gauge of the bare resultant matrix.

Equations (2)--(16) give the correct replacement: the **full corrected
numerator itself** has an \(O(p)\) operator, using the original scalar score.

### 8.2 Mellin expansion of the quotient

There is also an exact multiplicative expansion. For \(A,D,\xi\ne0\),
\[
\boxed{
e_p(\xi A/D)
=
\frac1{p-1}
\sum_{\chi}
G(\bar\chi)\chi(\xi)\chi(A)\bar\chi(D).
}
\tag{19}
\]
The principal coefficient is \(-1/(p-1)\), every nonprincipal Gauss
coefficient has modulus \(\sqrt p/(p-1)\), and the full coefficient vector has
exact squared mass \(1\).

Thus Mellin also removes the moving denominator without freezing it.

However, the existing all-Mellin theorem is for the **bare four-root
resultant**, while (19) requires the character \(\chi(A)\) of the full A02
numerator. A multiplicative character does not distribute across the additive
correction in (8). The existing literal B09 holonomy counterexamples also rule
out replacing the true phase by bare-resultant Mellin characters plus vertex
gauges.

Therefore (19) is a valid exact interface but **not** a scalar closure from the
current raw-resultant Mellin theorem.

### 8.3 Existing mixed B09 operator

The repository's tame mixed B09 theorem simultaneously keeps a true moving
additive voltage and the literal nonprincipal B09 Mellin quotient on the
two-dimensional physical source pair.

That theorem remains available and may be carried as a Hilbert-valued
decoration here, but its rational function is not automatically \(A/D\).
No transfer is claimed until an exact physical role map identifies the same
function on the same atoms.

This prevents the invalid step “both expressions have a moving denominator,
therefore the mixed theorem applies”.

## 9. What this actually solves

The following moving-denominator issues are now closed on the cleaned A02
branch:

1. the denominator need not be frozen;
2. no \(p\)-sized denominator menu is introduced;
3. no replacement of the physical scalar variable is made;
4. the full correction to the bare resultant is retained exactly;
5. the denominator Fourier mode is a genuine vertex gauge;
6. every nonzero numerator mode is a two-dimensional Fourier operator of norm
   \(p\), up to the already-paid constant physical pair fibre;
7. arbitrary B09/A02 provenance and the original \(1/(N_gN_h)\) may remain as
   Hilbert coordinates.

## 10. The remaining placement obstruction

Equation (9) reconstructs the literal scalar phase **before absolute values**.
It does not authorize taking an arbitrary physical edge mask of the complete
Fourier matrix and retaining the \(p\)-norm bound.

A row/column compression of (15) is harmless. An arbitrary entrywise mask can
destroy Fourier cancellation.

This is exactly where the current C01 fan-load obstruction reappears. If the
physical covariance atoms are first split over outer anchors and atomwise
squared, their weighted input norm is the original positive covariance
\[
\mathfrak F
=
\sum_{g\ne h,t\ne0}
\frac{C_g(t)C_h(t)}{N_gN_h},
\]
so no scalar saving has been created.

The next theorem must therefore place (15), or an equivalent Fourier
intertwiner, **before** outer-anchor/fan-load duplication:

> Express the genuine endpoint-disjoint scalar source as a bounded-multiplicity
> row/column compression (or a norm-controlled intertwining) of
> \(M_\lambda\otimes I_\mathcal H\), with the original
> \(1/(N_gN_h)\) still inside \(\mathcal H\), and only then perform the
> \((\lambda,\mu)\) square-sum from (9).

If this placement fails, the exact failure object is the entrywise physical
mask between the scalar covariance and the \((s,T)\)-Fourier plane. That mask,
not the denominator, is the next arithmetic object to count.

## 11. Explicit no-go ledger

The following shortcuts remain invalid:

- freezing \(a-b\) and paying all denominator values;
- replacing \(A\) by the bare resultant;
- applying the bare-resultant Mellin theorem to \(\chi(A)\);
- declaring distinct denominator values orthogonal direct-sum coordinates;
- replacing original \(N_g,N_h\) by crossed-row populations;
- applying the complete Fourier norm after an arbitrary entrywise edge mask;
- first taking B09 positive endpoint energy and only afterwards invoking signed
  scalar cancellation;
- counting the outer \(n^{-4}\) both explicitly and through normalized root
  coefficients.

The moving denominator itself is no longer the blocker. The live blocker is
the physical-mask / outer-anchor placement of the exact scalar Fourier kernel.


## 12. Finite-field regression

The independent regression
\`experiments/check_b09_a02_moving_denominator_scalar_fourier.py\`
checks the algebra and normalization without using floating-point character sums.

A local replay of the committed script passed with:

- 53,001 single-edge depressed-cubic resultant/scalar identities;
- 48,000 arbitrary-level rectangle switching identities;
- 13,200 genuine same-level moving-denominator identities;
- 1,432 exact two-dimensional quotient-Fourier identities in the cyclotomic group ring;
- 16,906 complete Fourier-kernel Gram orthogonality checks;
- 540 nonzero pair-state fibre buckets across the sampled fields, with maximum fibre exactly 2.

These are finite algebra/normalization checks, not an asymptotic proof.
