# Lossless square-root fourth-moment lift of the positive common-boundary source

**Status: PROVED exact lower-bound bridge. No scalar-eighth closure is claimed.**

The current positive-to-signed transfer based on the physical walk weights

\[
\omega(W)
=
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}
\]

is normalization-sharp at second order: ordinary Parseval sees
\(\sum\omega(W)^2\), while the positive common-boundary source is quadratic
in \(\sum\omega(W)\).  On a \(K\)-center boundary this is the exact
\(R_{\rm eff}\), and in the flat case the exact \(K\), loss.

There is a different exact embedding which removes that loss **at the
lower-bound stage**.

Take the square root of the physical walk weight as the Hilbert amplitude,
keep the same actual walk labels, and take a fourth Fourier moment before
discarding the boundary coordinate.  The purely diagonal Fourier
contractions then recover the original positive word weight exactly:

\[
\sqrt{\omega_1\omega_2\omega_3\omega_4}
\quad\leadsto\quad
\omega(W)\omega(W')
\]

on the diagonal pairing.

This gives a lossless lower

\[
\boxed{
\mathcal C_{\rm pos}
\le
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|\widetilde K_{\xi,\chi}\|_{HS}^4 .
}
\]

The price is equally precise: \(\widetilde K\) is a **square-root-weight
two-port operator**, not the original-weight operator from the existing
Schatten checkpoint.  Therefore no existing upper may be transplanted to it
without proof.

The result changes the live analytic target from

\[
\text{recover one lost factor }R_{\rm eff}
\]

to

\[
\text{prove a genuine fourth-moment upper for the square-root-weight
two-port contraction}.
\]

The square-root lift still preserves the actual outer records, the
twist-before-square order, and the exact two-port \(XDY\) factorization.

---

## 1. Physical data and original positive source

Fix one genuine prime \(p\), one exact nonzero scalar level, and one retained
physical two-port family.

A walk is

\[
W=(r;s,u)
\]

with actual center record \(r\), actual outer records \(s,u\), ordered graph
boundary

\[
\partial W=b,
\]

and genuine half-label

\[
x(W)=(Z(W),Q(W))
\in
G_p:=\mathbf F_p\times\mathbf F_p^\times.
\]

Retain the original physical walk weight

\[
\boxed{
\omega(W)
=
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}.
}
\tag{1}
\]

For one boundary put

\[
P_b
=
\sum_{\partial W=b}\omega(W).
\tag{2}
\]

The positive common-boundary source is

\[
\boxed{
\mathcal C_{\rm pos}
=
\sum_b P_b^2.
}
\tag{3}
\]

Equation (3) is exactly the original positive common-boundary square.  No
row population or outer record is changed below.

---

## 2. Square-root-weight twisted boundary operator

For

\[
\xi\in\mathbf F_p,
\qquad
\chi\in\widehat{\mathbf F_p^\times},
\]

define

\[
\boxed{
\widetilde K_{\xi,\chi}(b)
=
\sum_{\partial W=b}
\sqrt{\omega(W)}
\,e_p(\xi Z(W))\chi(Q(W)).
}
\tag{4}
\]

The phase is attached to every physical walk **before** any boundary square.

Thus this does not perform the forbidden operation

\[
\text{positive square}
\longrightarrow
\text{post hoc Fourier label}.
\]

Only the Hilbert amplitude has changed from \(\omega(W)\) to
\(\sqrt{\omega(W)}\).

---

## 3. Boundarywise fourth Fourier identity

For one fixed boundary \(b\), expand

\[
|\widetilde K_{\xi,\chi}(b)|^4.
\]

A term indexed by four walks
\(W_1,W_2,W_3,W_4\) has coefficient

\[
\sqrt{
\omega(W_1)\omega(W_2)\omega(W_3)\omega(W_4)
}
\]

and character phase

\[
e_p\!\left(
\xi[Z_1-Z_2+Z_3-Z_4]
\right)
\chi\!\left(
Q_1Q_2^{-1}Q_3Q_4^{-1}
\right).
\]

Full additive--multiplicative orthogonality gives

\[
\begin{aligned}
&\frac1{p(p-1)}
\sum_{\xi,\chi}
|\widetilde K_{\xi,\chi}(b)|^4
\\
&\qquad =
\sum_{\substack{
W_1,W_2,W_3,W_4:\ \partial W_i=b\\
Z_1-Z_2+Z_3-Z_4=0\\
Q_1Q_2^{-1}Q_3Q_4^{-1}=1
}}
\sqrt{
\omega_1\omega_2\omega_3\omega_4
}.
\end{aligned}
\tag{5}
\]

Every surviving coefficient in (5) is nonnegative.

For the **live common-boundary word** interpretation, retain the crossed
word-diagonal subfamily

\[
W_1=W_4,
\qquad
W_2=W_3.
\tag{6}
\]

It always satisfies the two Fourier constraints.  Under the pairing

\[
C=(W_1,W_2),
\qquad
C'=(W_4,W_3),
\]

this is exactly

\[
C'=C.
\]

Thus, whenever \(W_1\ne W_2\), the diagonal contribution is one genuine
off-diagonal common-boundary word collided with itself, not a self-walk
degeneracy.

Its full contribution is

\[
\sum_{W_1,W_2:\ \partial W_i=b}
\omega(W_1)\omega(W_2)
=
P_b^2.
\tag{7}
\]

If the physical carrier deletes the center diagonal \(W_1=W_2\), the same
argument gives the exact live lower

\[
\sum_{\substack{W_1,W_2:\ \partial W_i=b\\W_1\ne W_2}}
\omega(W_1)\omega(W_2)
=
P_b^2-\sum_{\partial W=b}\omega(W)^2.
\tag{7'}
\]

On a polynomial root-private book this differs from \(P_b^2\) by the usual
lower-order diagonal term.

Therefore

\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\widetilde K_{\xi,\chi}(b)|^4
\ge
P_b^2.
}
\tag{8}
\]

No effective-support hypothesis occurs.

---

## 4. Lossless global lower

Summing (8) over the actual graph boundaries gives

\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\sum_b
|\widetilde K_{\xi,\chi}(b)|^4
\ge
\mathcal C_{\rm pos}.
}
\tag{9}
\]

Pointwise,

\[
\sum_b |z_b|^4
\le
\left(\sum_b|z_b|^2\right)^2.
\]

Hence

\[
\boxed{
\mathcal C_{\rm pos}
\le
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|\widetilde K_{\xi,\chi}\|_{HS}^4.
}
\tag{10}
\]

This is the promised lossless positive-to-spectral lower.

It uses the complete physical sampling measure \(1/[p(p-1)]\); no sparse
frequency bank has been renormalized to mass one.

---

## 5. Why this removes the old \(R_{\rm eff}\) loss

Take one boundary with \(K\) walks of equal physical weight

\[
\omega(W)=w.
\]

Then

\[
P_b^2=K^2w^2.
\tag{11}
\]

For the original-weight second-order transform,

\[
K_{\xi,\chi}(b)
=
\sum_W
w\,e_p(\xi Z(W))\chi(Q(W)),
\]

Parseval only sees the atom square mass

\[
Kw^2.
\tag{12}
\]

Thus the exact loss is \(K\).

For the square-root transform (4), the diagonal fourth contribution is

\[
K^2w^2,
\tag{13}
\]

which is exactly (11).

So the old obstruction was not a theorem saying that the positive square
can never enter harmonic analysis without a \(K\)-loss.  It says something
more specific:

> a **second moment of the original-weight walk transform** cannot recover
> the positive square.

Equation (10) shows that a **fourth moment of the square-root-weight
transform** has the correct homogeneity.

---

## 6. Exact two-port factorization survives

Write the physical walk weight as the product of its two real port weights:

\[
\omega(W)
=
\omega_1(r,s)\omega_2(r,u),
\]

where

\[
\omega_1(r,s)
=
\frac1{N_{g(r)}N_{g(s)}},
\qquad
\omega_2(r,u)
=
\frac1{N_{g(r)}N_{g(u)}}.
\tag{14}
\]

Then

\[
\boxed{
\sqrt{\omega(W)}
=
\sqrt{\omega_1(r,s)}
\sqrt{\omega_2(r,u)}.
}
\tag{15}
\]

Therefore the same exact C02/C08 intermediate center state and the same
cross-code sign operator \(D\) give

\[
\boxed{
\widetilde K_{\xi,\chi}
=
\widetilde X_{\xi,\chi}
D
\widetilde Y_{\xi,\chi},
}
\tag{16}
\]

where the only modification is

\[
\omega_i
\longmapsto
\sqrt{\omega_i}
\]

inside the two port analysis/synthesis maps.

All actual outer records, exact lifts, role labels and Hilbert decorations
remain available.  No prefix-copy coordinate is introduced.

This is important: the square-root lift is not an abstract Fourier
reweighting which forgets physical provenance.  It is a genuine two-port
operator on the same center Hilbert space.

---

## 7. Compatibility with the scalar measure

A live word-diagonal term in (5) has

\[
(W_1,W_2,W_3,W_4)=(W,W',W',W),
\]

and therefore weight

\[
\sqrt{\omega(W)\omega(W')\omega(W')\omega(W)}
=
\omega(W)\omega(W').
\tag{17}
\]

For \(W\ne W'\), that is exactly the original clean four-edge
common-boundary word weight.

Thus (10) does **not** claim that the scalar problem itself has square-root
weights.  Square roots appear only in the Hilbert amplitude; the diagonal
fourth contraction returns the original scalar measure exactly once.

This is the same standard Hilbert-space placement principle used when a
physical atom of measure \(d\mu\) is represented by a coefficient
\(\sqrt{d\mu}\).

---

## 8. What existing upper bounds do not automatically give

The existing original-weight two-port operator is

\[
K_{\xi,\chi}(b)
=
\sum_{\partial W=b}
\omega(W)e_p(\xi Z(W))\chi(Q(W)).
\]

The proved identity

\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4
=
\mathcal E_{H,\nu}
\]

is therefore a different object.

One may **not** replace \(K\) by \(\widetilde K\) in that upper simply
because (16) has the same formal factorization.

Likewise the old effective-rank warning remains correct for \(K\).

The new lower (10) is useful only if one proves a matching upper for

\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|
\widetilde X_{\xi,\chi}
D
\widetilde Y_{\xi,\chi}
\|_{HS}^4.
}
\tag{18}
\]

This is a genuinely different nonseparable multi-port contraction.

---

## 9. Relation to the current two-transition B09 placement

The two-transition Hilbert placement theorem represents each scalar atom by
the square root of its physical measure and keeps the opposite transition as
a Hilbert coordinate.  Therefore the square-root philosophy of (4) is
compatible with the **type** of the existing B09 Hilbert embedding.

What is not yet proved is the required fourth contraction after both ports
are composed.

The local inputs already available for such an upper are:

1. the true one-transition graph-gap/shared-character \(p^{-1}\) Bessel
   estimate with arbitrary Hilbert-valued coefficients;
2. the opposite transition phases as diagonal Hilbert unitaries;
3. the exact two-port \(XDY\) center factorization;
4. the subpower eighth-edge closing fibre for equal physical
   \((H,\nu)\).

None of these alone supplies (18), because applying one-port estimates after
separating the two ports can lose exactly the center-support factor one is
trying to avoid.

So the square-root lift identifies the current signed target in a form
which is both lossless on the lower side and honest about the missing upper.

---

## 10. Comparison with the fixed-outer broad-label route

The previous exact dichotomy was

\[
\text{large original-weight mixed second moment}
\quad\text{or}\quad
\text{broad fixed-outer labels}.
\]

Equation (10) adds a third route which does not require compressing those
labels:

\[
\boxed{
\text{positive common-boundary square}
\Longrightarrow
\text{large square-root-weight full spectral fourth moment}.
}
\tag{19}
\]

Hence a physically near-Sidon fixed-outer label set is no longer an
obstruction to the **lower bound** in this fourth-moment formulation.

It can still be an obstruction to the required upper, because a diffuse
center family may make the square-root two-port contraction large.  That is
now an operator question rather than a Parseval normalization question.

---

## 11. Exact successor

The highest-value theorem on this lane is now:

> **Square-root two-port fourth theorem.**  
> On the genuine endpoint-private exact-level carrier, with original
> reciprocal-row measures represented by their Hilbert square roots, prove a
> strict bound for
> \[
> \frac1{p(p-1)}
> \sum_{\xi,\chi}
> \|
> \widetilde X_{\xi,\chi}
> D
> \widetilde Y_{\xi,\chi}
> \|_{HS}^4
> \]
> using the literal B09 character and graph-gap phase before either outer
> anchor is squared.

A sufficient proof may use a noncommutative \(S_4\) estimate on one port, a
two-center contraction, or an arithmetic inverse for near-extremizers.

A proof that first bounds \(\widetilde X\) and \(\widetilde Y\) by their
phase-blind Hilbert--Schmidt norms is not sufficient; it reproduces the
known critical line.

---

## 12. Verdict

**PROVED**

\[
\boxed{
\mathcal C_{\rm pos}
\le
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|\widetilde K_{\xi,\chi}\|_{HS}^4.
}
\]

The bridge is

- lossless in the original common-boundary scalar weight;
- exact in the complete sampling normalization;
- twist-before-square;
- compatible with actual outer-record provenance;
- compatible with the exact two-port \(XDY\) center factorization.

**NOT PROVED**

- a strict fourth-moment upper for \(\widetilde K\);
- a double-nontrivial-only version of the lower;
- scalar eighth closure.

The old \(R_{\rm eff}\) obstruction remains sharp for the original-weight
second moment, but it is **not** an obstruction to this square-root-weight
fourth-moment lift.


---

## 13. Existing eighth-edge closing gives a legal but very crude upper

The square-root fourth moment is not disconnected from the existing C08
collision machinery.

Use the proved theorem in

\`checkpoints/c08-equal-hnu-eight-edge-closing-fibre.md\`.

A term of the boundarywise fourth expansion in (5) is four two-port walks
with one common graph boundary.  Pair them into two physical four-edge words

\[
C=(W_1,W_2),
\qquad
C'=(W_4,W_3),
\]

with the orientation chosen so that the Fourier constraints in (5) are
exactly

\[
H(C)=H(C'),
\qquad
\nu(C)=\nu(C').
\tag{20}
\]

Thus the square-root fourth expansion is a **subfamily** of the genuine
equal-\((H,\nu)\) eighth-edge collision family.

For one decorated transition \(e\), let its original two-port edge weight be

\[
\omega_e\ge0
\]

and put

\[
v(e)=\sqrt{\omega_e}.
\tag{21}
\]

Then the product of the eight \(v(e)\)'s in the pair \((C,C')\) is exactly

\[
\sqrt{\omega(W_1)\omega(W_2)\omega(W_3)\omega(W_4)},
\tag{22}
\]

the coefficient appearing in (5).

Consequently checkpoint 19, applied with

\[
\beta_{1/2}
=
\max_e \sqrt{\omega_e},
\qquad
\mu_{1/2}
=
\sum_e\sqrt{\omega_e},
\tag{23}
\]

gives the legal sandwich

\[
\boxed{
\mathcal C_{\rm pos}
\le
\frac1{p(p-1)}
\sum_{\xi,\chi}
\sum_b|\widetilde K_{\xi,\chi}(b)|^4
\le
M^{o(1)}
\beta_{1/2}\mu_{1/2}^7.
}
\tag{24}
\]

So no new eighth-edge algebra is needed for the square-root lift.

However, (24) is far too crude for scalar closure because it frees seven
decorated transitions independently and destroys the shared-center / fixed
outer-boundary geometry.

### Dyadic complete-book audit

On a dyadic complete root-private \(K\)-book with

\[
N_{g(R)}\asymp G,
\]

one crossed transition has original edge weight

\[
\omega_e\asymp G^{-2},
\qquad
v(e)\asymp G^{-1}.
\]

There are \(\Theta(K^2)\) center--outer transitions, so

\[
\beta_{1/2}\asymp G^{-1},
\qquad
\mu_{1/2}\asymp K^2G^{-1}.
\tag{25}
\]

Checkpoint 19 therefore gives only

\[
M^{o(1)}\beta_{1/2}\mu_{1/2}^7
\asymp
M^{o(1)}K^{14}G^{-8}.
\tag{26}
\]

But the actual positive source is only

\[
\mathcal C_{\rm pos}
\asymp
K^4G^{-8}.
\tag{27}
\]

Thus the generic seven-free-edge closing bound is loose by

\[
\boxed{K^{10}}
\tag{28}
\]

on the canonical complete book.

This is not a defect of the eighth-edge closing theorem.  It is exactly the
cost of forgetting that the four walks in (5)

- use one common physical boundary;
- hence fix the same two actual outer records on a root-private book;
- and differ primarily in their center records.

Therefore the square-root route does **not** ask for another closing-fibre
theorem.  It asks for a center-coupled operator estimate which uses the
common-boundary geometry before the first seven edges are released.

---

## 14. Sharpened successor

The precise next target is now the same-center/fixed-outer version of (18):

\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\sum_b
\left|
\sum_{\partial W=b}
\sqrt{\omega(W)}
e_p(\xi Z(W))\chi(Q(W))
\right|^4
}
\tag{29}
\]

with the two actual outer records kept fixed inside every \(b\)-block.

The lower is already \(\mathcal C_{\rm pos}\).

A useful upper must gain from one of:

1. a genuine two-center B09 contraction before either port is separated;
2. a fixed-outer arithmetic inverse for large additive--multiplicative
   energy of the center label map;
3. a noncommutative port \(S_4\) estimate which retains the common center
   Hilbert axis.

The global \(\beta\mu^7\) eighth-edge bound, phase-blind separate-port
Hilbert--Schmidt bounds, and another bounded single-label fibre theorem are
all exponent-insufficient.


---

## 15. Sharp Sidon saturation: the lossless fourth lower can be entirely word-diagonal

The lower (9)--(10) is normalization-correct, but it does **not** by itself
produce a nontrivial signed surplus.

This is sharp.

Fix one boundary and suppose the genuine walk labels

\[
x_i=(Z_i,Q_i)\in G_p
\]

form a Sidon set in the difference sense:

\[
x_i x_j^{-1}=x_k x_\ell^{-1}
\]

with \(i\ne j\), \(k\ne\ell\) implies

\[
(i,j)=(k,\ell).
\]

Let the physical walk weights be arbitrary \(w_i>0\), and use square-root
amplitudes \(\sqrt{w_i}\).

The fourth Fourier energy is

\[
\mathfrak E_4
=
\frac1{|G_p|}
\sum_{\rho\in\widehat G_p}
\left|
\sum_i\sqrt{w_i}\rho(x_i)
\right|^4.
\tag{30}
\]

Under the Sidon hypothesis, every surviving quadruple belongs to one of the
two trivial pairings

\[
i=j,\ k=\ell
\]

or

\[
i=\ell,\ j=k.
\]

Their intersection is \(i=j=k=\ell\). Hence

\[
\boxed{
\mathfrak E_4
=
2\left(\sum_iw_i\right)^2
-
\sum_iw_i^2.
}
\tag{31}
\]

Thus

\[
\mathfrak E_4
\asymp
P_b^2
\]

with no nontrivial additive--multiplicative collision at all.

For equal weights \(w_i=w\) on \(K\) walks,

\[
\mathfrak E_4
=
(2K^2-K)w^2,
\qquad
P_b^2=K^2w^2.
\tag{32}
\]

So the square-root fourth lower can be saturated, up to the unavoidable
factor two from the two Wick pairings, by a maximally dispersed Sidon label
set.

This is fully compatible with the repository's proved one-port
relative-Sidon geometry.

Therefore

\[
\boxed{
\text{square-root fourth moment removes the homogeneity loss, but not the
structural diagonal floor.}
}
\tag{33}
\]

A scalar closure cannot follow merely from (10) plus an upper of the same
order.

One needs either

1. a lower for the **connected/off-word-diagonal** fourth energy;
2. a theorem that a hard scalar excess forces many nontrivial equal-label
   word collisions beyond (31);
3. or the original second-moment/coherent-mode route with an arithmetic
   inverse controlling \(R_{\rm eff}\).

This sharpens the role of the square-root lift: it is a useful
normalization-preserving reformulation, not a free replacement for the
coherent signed transfer.

---

## 16. Corrected verdict

**PROVED**

- the live off-diagonal positive common-boundary weight embeds losslessly
  into the square-root-weight fourth Fourier collision form through the
  physical word-diagonal \(C=C'\);
- the exact two-port square-root factorization survives;
- checkpoint 19 applies as a legal, though very crude, global upper;
- a Sidon label family saturates the fourth lower at diagonal scale.

**NOT PROVED, and not implied by the lift**

- a nontrivial/off-diagonal spectral fourth surplus;
- a coherent nonprincipal mode without the old effective-support loss;
- a scalar contradiction from the full fourth moment alone.

So the square-root route does not erase the main arithmetic problem.  It
moves it to the precise question of **connected two-word energy beyond the
word-diagonal floor**.
