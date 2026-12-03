# C02 checkpoint 05 — a root-private scalar star forces generic A02 code and opposite-level spread

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED bridge. Scalar eighth remains open.

Input: \`checkpoints/c02-high-fiber-root-private-clique-reduction.md\`.

That checkpoint shows that a fixed-power C02 excess produces one scalar
four-sum level containing a polynomial-size family of mutually root-disjoint,
four-distinct records with distinct ordinary four-root sums.  Here that family
is put directly into the A02 fixed-outer / variable-inner transition
coordinates.

The key extra fact is that equality of the two four-sums makes the two signed
records produced by the pairing lie on **opposite exact levels** \(t,-t\).
This is the exact sign pattern used by the current B09 alternate matching.

## 1. Canonical generic pairing of a four-distinct positive record

Let
\[
a_1<a_2<a_3<a_4
\]
be the four physical roots of one retained four-distinct record.

Use the interleaved pairing
\[
U_0=(a_1,a_3),
\qquad
U_1=(a_2,a_4).
\tag{1}
\]

Write
\[
s(U)=u+v,\qquad Q(U)=u^2+v^2.
\]
Then
\[
a:=s(U_1)-s(U_0)
=(a_2-a_1)+(a_4-a_3)>0,
\tag{2}
\]
and
\[
c:=Q(U_1)-Q(U_0)
=(a_2^2-a_1^2)+(a_4^2-a_3^2)>0.
\tag{3}
\]

Thus the two outer nondegeneracy coordinates required by A02 satisfy
\[
\boxed{a\,c\ne0}
\tag{4}
\]
automatically.  No exceptional partition of the base record has to be
discarded.

Now take any other four-distinct positive record
\[
b_1<b_2<b_3<b_4
\]
and use the same interleaving rule
\[
V_0=(b_1,b_3),
\qquad
V_1=(b_2,b_4).
\tag{5}
\]

In A02's convention
\[
b:=s(V_0)-s(V_1)
=
-(b_2-b_1)-(b_4-b_3)<0,
\tag{6}
\]
so
\[
\boxed{b\ne0.}
\tag{7}
\]

Therefore every target record in the root-private family lies in the generic
A02 branch
\[
abc\ne0.
\tag{8}
\]

The sorting/pairing step loses only the fixed permutation multiplicity already
allowed in the task-pool audit.

## 2. Equality of four-sum scores gives opposite signed levels

Let \(T(U)=P(u)+P(v)\) be the same-sign pair score for the fixed cubic.

Suppose the base four-tuple and target four-tuple lie on the same scalar
four-sum level \(w\):
\[
T(U_0)+T(U_1)
=
T(V_0)+T(V_1)
=
w.
\tag{9}
\]

Define the two signed record levels
\[
t_0=T(U_0)-T(V_0),
\qquad
t_1=T(U_1)-T(V_1).
\tag{10}
\]
Then (9) gives the exact identity
\[
\boxed{t_1=-t_0.}
\tag{11}
\]

Thus every projected-fiber collision in the star canonically yields an
opposite-level pair
\[
\boxed{(+t,-t).}
\tag{12}
\]

No congruence or first-prime reduction is involved in (11).

## 3. Exact transition frequency and the level

Put
\[
\alpha=T(U_1)-T(U_0),
\qquad
\beta=T(V_1)-T(V_0).
\tag{13}
\]
The outer quantity \(\alpha\) is fixed once the base record is fixed.

Solving (9) and (13),
\[
T(U_0)=\frac{w-\alpha}{2},
\qquad
T(V_0)=\frac{w-\beta}{2}.
\]
Hence
\[
\boxed{
t_0=\frac{\beta-\alpha}{2},
\qquad
t_1=-\frac{\beta-\alpha}{2}.
}
\tag{14}
\]

Therefore exact variation of A02's inner cubic transition frequency
\(\beta\) is exactly the variation of the opposite signed level \(t\), up to
one fixed affine change.

For the depressed cubic \(P_\kappa(x)=x^3+\kappa x\), the pure-cubic A02
coordinate is recovered by the shear
\[
\beta_3
=
\beta_\kappa+\kappa b,
\tag{15}
\]
because \(b=s(V_0)-s(V_1)\).  Hence the bounded-fibre theorem for the pure
cubic is unchanged after adjoining the fixed linear term: one simply uses
\((\beta_\kappa,b)\) instead of \((\beta_3,b)\).

## 4. Polynomial exact-level support in a root-private star

Fix the common four-sum \(w\).  If \(\beta\) is prescribed, then
\[
T(V_0)=\frac{w-\beta}{2},
\qquad
T(V_1)=\frac{w+\beta}{2}
\tag{16}
\]
are both prescribed exact binary cubic two-sum levels.

The uniform binary two-sum theorem gives only \(M^{o(1)}\) ordered physical
representations of each prescribed pair score.  Therefore
\[
\boxed{
\#\{\text{target four-tuples with one fixed }\beta\}
\le M^{o(1)}.
}
\tag{17}
\]

By (14), the same is true for one fixed exact opposite level \(t\):
\[
\boxed{
\#\{\text{target four-tuples with one fixed }t\}
\le M^{o(1)}.
}
\tag{18}
\]

The \(t=0\) subfamily is also \(M^{o(1)}\), since then both inner pair scores
are the fixed outer pair scores.  Thus a polynomial-size root-private star is
automatically supported on polynomially many **nonzero** exact opposite
levels.

If the star size is \(L\),
\[
\boxed{
\#\{t\ne0\}
\ge L\,M^{-o(1)}.
}
\tag{19}
\]

## 5. A02 four-coordinate transition code is bounded-to-one on the whole star

For the fixed outer pair-pair \(U_0,U_1\), A02's arbitrary-level theorem
applies to every inner transition \(V_0\to V_1\) on the generic branch
(8).  In pure-cubic coordinates its exact code is
\[
\boxed{
(\beta,\ b,\ \Delta_\square R,\ W_\square),
}
\tag{20}
\]
and has absolute physical fibre at most \(8\).

After the linear-term shear (15), the same statement holds for the depressed
cubic with \(\beta_\kappa\) in place of \(\beta_3\).  Therefore
\[
\boxed{
\#\operatorname{supp}
(\beta,b,\Delta_\square R,W_\square)
\ge \frac{L}{8}.
}
\tag{21}
\]

Because the original root-private family has mutually disjoint physical root
sets, these are genuine distinct physical transitions; no shared-root
multiplicity is hiding inside (21).

## 6. Consequence of a fixed-power C02 excess

Checkpoint 04 gives, from
\[
E_8^{\rm proj,off}\ge n^{5+\delta},
\]
a root-private same-\(w\) family of size
\[
L\ge n^{\delta/2-o(1)}.
\tag{22}
\]

Equations (19) and (21) yield
\[
\boxed{
\#\{t\ne0\}
\ge n^{\delta/2-o(1)},
}
\tag{23}
\]
and
\[
\boxed{
\#\operatorname{supp}
(\beta,b,\Delta_\square R,W_\square)
\ge n^{\delta/2-o(1)}.
}
\tag{24}
\]

So the “many A02 codes” alternative suggested by the previous C02 frontier
is not merely a possible successor: it is forced by every fixed-power raw
projected-fiber counterexample.

## 7. Exact interface with B09 / first-prime coloring

Each target record now gives two signed records on exact levels
\[
+t,\qquad -t,
\]
with the same \(t\ne0\).  If a genuine first prime \(p\) is assigned to
that exact level by the existing inverse selection, then
\[
t=pK
\]
and the paired signed records lie on
\[
+pK,\qquad -pK.
\]

This is exactly the level pattern in B09's alternate matching / prime
transport checkpoint.  The present result does **not** yet assert that a
positive fraction of the raw root-private star survives one common
first-prime cell, nor does it alter any row factor.  It identifies the exact
unweighted carrier to which the B09/A01 weighted transfer must be applied.

## 8. Live successor

The raw positive problem has now been reduced past the following failure
modes:

- low effective transverse support;
- small scalar fibers;
- shared-root concentration;
- few exact opposite levels;
- bounded A02 transition-code support;
- fixed or sublinear \(J\)-support.

A fixed-power survivor simultaneously has

1. a root-private common-\(w\) star of polynomial size;
2. polynomially many nonzero exact opposite levels \(\pm t\);
3. polynomially many generic A02 codes
   \((\beta,b,\Delta_\square R,W_\square)\).

The next sharp task is a **weighted transport lemma**:

> transfer a polynomial fraction of this root-private exact-level/A02-code
> spread into the genuine first-prime decomposition while retaining
> \(1/(N_gN_h)\), the selected first-prime color, and the exact lift labels.

If that transfer stays diffuse, A02/B01 hybrid energy is available.  If it
collapses, the collapse must exhibit a repeated first-prime / lift pattern
on a root-private family, where B03's rooted exact-lift multiplicity can be
applied.

No scalar-eighth closure is claimed.
