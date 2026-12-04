# Principal B09 graph: exact character/tensor spectral reduction and the real \(pN\) target

**Branch:** \`research/incidence-closure-no-prime-menu\`  
**Status:** proved exact spectral reduction of the clean principal graph; isolated the missing operator estimate; ruled out the naive three-dimensional coefficient-space point-polynomial shortcut by a clean finite-field regression. The unrestricted scalar eighth remains **OPEN**.

The current all-prime common-neighbour theorem gives
\[
e(G_\lambda)
\ll
M^{o(1)}
\bigl(N^{3/2}n^{1/2}+N\bigr),
\]
and the three-reference theorem improves the high-degree part to
\[
e(G_\lambda)
\ll
M^{o(1)}
\bigl(N^{5/3}+nN\bigr).
\]

At the top root-injective scale
\[
p\asymp n,\qquad N\asymp n^2,
\]
the target is
\[
e(G_\lambda)\ll M^{o(1)}nN.
\]

This note identifies the exact finite-field mixing theorem that would give
that bound in one line.

The principal graph is not an arbitrary algebraic incidence graph.  After
the literal B09 gauge is removed, every nonprincipal multiplicative
character matrix is a **compression of the tensor square of one physical
chord kernel**.

Thus the live incidence target is equivalent to a root-scale spectral
estimate for that compressed tensor operator.

## 1. Clean transition space

Fix

- one good root-scale prime \(p\asymp n\);
- one nonzero exact integer transition increment \(T\);
- the globally root/score-injective physical support \(A_p\);
- one clean fixed orientation.

Let
\[
\mathcal V_T
\]
be any prepared physical transition set
\[
E=(a,b)
\]
with
\[
d(b)-d(a)=T
\]
as an exact integer identity.

Write
\[
N=|\mathcal V_T|.
\]

All static endpoint-disjoint, exact-lift, fixed-word, hole, and other
physical masks may remain.

Use the exact antisymmetric B09 kernel
\[
\varphi(c,d)=d(c)\frac{\lambda(c,d)}{\mu(c,d)}
\]
on the live chord-pair chart.  The already-proved reciprocity theorem gives
\[
\varphi(d,c)=-\varphi(c,d).
\]

For
\[
E=(a,b),\qquad F=(c,e),
\]
the gauge-free principal observable is
\[
\boxed{
H(E,F)
=
\frac{\varphi(a,b)\varphi(c,e)}
     {\varphi(a,c)\varphi(b,e)}.
}
\tag{1}
\]

The zero/denominator/shared-root lanes are kept separate.  Their existing
positive Schur/divisor prices are \(M^{o(1)}nN\), so they may be added back
after the clean estimate below.

## 2. Multiplicative projector

Fix
\[
\Lambda\in\mathbf F_p^\times.
\]

On the clean pair set,
\[
\mathbf1_{H(E,F)=\Lambda}
=
\frac1{p-1}
\sum_{\chi\in\widehat{\mathbf F_p^\times}}
\overline{\chi(\Lambda)}\,
\chi(H(E,F)).
\tag{2}
\]

Define the character matrix
\[
\mathsf M_\chi(E,F)
=
\chi(H(E,F))
\tag{3}
\]
on live pairs and zero on the already-separated nonlive pairs.

The principal character contributes at most
\[
\frac{N^2}{p-1}.
\tag{4}
\]

Thus
\[
e(G_\Lambda)
\le
\frac{N^2}{p-1}
+
\frac1{p-1}
\sum_{\chi\ne1}
\left|
\langle \mathbf1,\mathsf M_\chi\mathbf1\rangle
\right|
+
M^{o(1)}nN.
\tag{5}
\]

This is exact character orthogonality; no signed lower is being inferred
from a positive graph.

## 3. Tensor factorization

For one character define the chord matrix
\[
\mathsf K_\chi(c,d)
=
\mathbf1_{\rm live}(c,d)\,
\overline{\chi(\varphi(c,d))}.
\tag{6}
\]

Also define the diagonal transition unit
\[
\mathsf D_\chi(E)
=
\chi(\varphi(a,b)),
\qquad E=(a,b).
\tag{7}
\]

Then (1) gives, on every clean pair,
\[
\boxed{
\mathsf M_\chi(E,F)
=
\mathsf D_\chi(E)\,
\overline{\mathsf D_\chi(F)}\,
\mathsf K_\chi(a,c)\,
\mathsf K_\chi(b,e).
}
\tag{8}
\]

Let
\[
P_T:
\ell^2(\text{all ordered chord pairs})
\longrightarrow
\ell^2(\mathcal V_T)
\]
be the coordinate restriction to the actual transition set.

After the harmless diagonal units and the fixed tensor-coordinate
permutation,
\[
\boxed{
\mathsf M_\chi
\sim
P_T
\bigl(
\mathsf K_\chi\otimes\mathsf K_\chi
\bigr)
P_T^*.
}
\tag{9}
\]

Therefore
\[
\boxed{
\|\mathsf M_\chi\|_{\rm op}
=
\left\|
P_T
(\mathsf K_\chi\otimes\mathsf K_\chi)
P_T^*
\right\|_{\rm op}.
}
\tag{10}
\]

This is the exact spectral form of the principal incidence problem.

The exact-\(T\) transition restriction is essential.  Removing it before
taking the tensor norm is precisely the normalization loss already audited
in the shared-character row-block program.

## 4. One operator estimate closes the incidence target

From (5),
\[
\left|
\langle \mathbf1,\mathsf M_\chi\mathbf1\rangle
\right|
\le
N\|\mathsf M_\chi\|_{\rm op}.
\]

Hence the sufficient estimate
\[
\boxed{
\frac1{p-2}
\sum_{\chi\ne1}
\|\mathsf M_\chi\|_{\rm op}^2
\ll
M^{o(1)}p^2
}
\tag{11}
\]
implies by Cauchy
\[
\frac1{p-1}
\sum_{\chi\ne1}
\left|
\langle\mathbf1,\mathsf M_\chi\mathbf1\rangle
\right|
\ll
M^{o(1)}pN.
\]

Consequently
\[
\boxed{
e(G_\Lambda)
\ll
M^{o(1)}
\left(
\frac{N^2}{p}+pN
\right).
}
\tag{12}
\]

At
\[
p\asymp n,\qquad N\le M^{o(1)}n^2,
\]
both terms are
\[
\le M^{o(1)}nN.
\]

Thus (11) is exactly the missing one-power principal-incidence theorem.

A stronger pointwise estimate
\[
\|\mathsf M_\chi\|_{\rm op}\ll M^{o(1)}p
\tag{13}
\]
for every nonprincipal \(\chi\) is sufficient but not necessary.

## 5. Weighted version

Let
\[
b_E\ge0
\]
be arbitrary original physical vertex weights and put
\[
B=\sum_Eb_E.
\]

Use
\[
x_E=\sqrt{b_E}
\]
and the weighted character compression
\[
\mathsf A_\chi
=
D_{\sqrt b}\,
\mathsf M_\chi\,
D_{\sqrt b}.
\tag{14}
\]

Then
\[
\sum_{E,F}b_Eb_F\mathbf1_{H(E,F)=\Lambda}
=
\frac1{p-1}
\sum_\chi
\overline{\chi(\Lambda)}
\langle x,\mathsf A_\chi x\rangle.
\tag{15}
\]

Therefore the exact weighted spectral target is
\[
\boxed{
\mathbb E_{\chi\ne1}
\|\mathsf A_\chi\|_{\rm op}^2
\ll
M^{o(1)}
\eta^2,
}
\tag{16}
\]
at whatever operator scale \(\eta\) matches the genuine row weights.

The existing C04 shared-character tensor theorem proves the **typing** in
(14): the exact record space is a coordinate compression of the two crossed
chord operators, and the same physical character appears on both tensor
legs.  Its corrected normalization audit also explains why one must exploit
the exact-\(T\) restriction **inside** the trace rather than estimate the
full chord tensor first.

Thus (9)--(16) are compatible with the original reciprocal-row weights and
do not introduce a second character.

## 6. Why the current two/three-reference bounds cannot imply (12)

The codegree statements alone are combinatorially insufficient.

Take an abstract random bipartite graph on \(N+N\) vertices with average
degree
\[
d=N^{2/3}.
\]
Then

- its edge count is
  \[
  Nd=N^{5/3};
  \]
- a typical pair codegree is
  \[
  d^2/N=N^{1/3};
  \]
- a typical triple codegree is
  \[
  d^3/N^2\asymp1.
  \]

At
\[
N=n^2,
\]
the pair codegree \(N^{1/3}=n^{2/3}\) is below the available \(O(n)\)
physical pair-codegree ceiling, while the triple codegree is already
constant.

Hence the presently proved

- two-reference \(O(n)\) common-neighbour geometry, and
- generic three-reference \(O(1)\) common-neighbour geometry

are fully compatible with an \(N^{5/3}\) graph.

Any improvement to \(nN\) must use the actual B09 algebra/character
pseudorandomness, exact arithmetic provenance, or another physical label.
No further purely abstract codegree iteration can do it.

## 7. Direct low-dimensional point-polynomial mixing does not apply

One possible shortcut would be to clear denominators in
\[
H(E,F)=1
\]
and hope that the family of candidate polynomials
\[
P_E(F)
\]
lies in a three-dimensional linear coefficient space.  A point-polynomial
mixing theorem with a \(q^{(\dim V-1)/2}\) error would then have the desired
\(p\)-scale error.

The literal family is not that small.

Write
\[
\varphi(c,d)=A(c,d)/B(c,d),
\]
where
\[
A(c,d)
=
\bigl(j_cQ_d-j_dQ_c\bigr)
(z-x)Q(z,x),
\]
\[
B(c,d)
=
(z-x)Q(w,y)-(w-y)Q(z,x).
\]

For one reference transition
\[
E=(a,b),
\]
the cleared candidate polynomial is
\[
\boxed{
P_E(c,e)
=
A(a,b)A(c,e)B(a,c)B(b,e)
-
B(a,b)B(c,e)A(a,c)A(b,e).
}
\tag{17}
\]

The exact regression
\[
\texttt{experiments/incidence\_principal\_polynomial\_span.py}
\]
works at
\[
p=101,\qquad \kappa=1,\qquad T=7.
\]
It chooses 50 clean reference transitions with

- four distinct reference roots;
- nonzero reference chord scores;
- nonzero derivatives;
- live \(A(a,b),B(a,b)\);
- the same fixed transition increment \(T\).

Expanding (17) in the four candidate-root variables gives 805 occurring
monomials, and the 50 coefficient vectors have
\[
\boxed{\operatorname{rank}_{\mathbf F_{101}}\ge25.}
\tag{18}
\]

Thus the literal family is not contained in any three-dimensional
coefficient subspace, even after the fixed-\(T\) restriction.

This does not exclude a more subtle nonlinear change of variables.  It
does rule out the naive direct low-dimensional coefficient-space shortcut.

## 8. Relation to the existing one-character program

The C04 one-character theory already proves several pieces needed for
(11):

1. \(\varphi=d\,\theta\), so the literal principal phase and the physical
   quotient phase differ only by score-diagonal gauges;
2. the same character must be used on both crossed tensor legs;
3. fixed-row B09 holonomy has a strong \(S_4\) count;
4. exact-\(T\) record spaces are coordinate subspaces, not copied
   coefficients;
5. the current loss occurs because the chord-level tensor norm is taken
   before the exact carry restriction is fully exploited.

Therefore the most direct successor is not another incidence theorem on
common-neighbour curves.

It is the record-level root-scale estimate (11), using the exact carry
equations before the two chord factors are separated.

A useful intermediate target is:

> for one root-scale \(p\), one exact nonzero \(T\), and one nonprincipal
> \(\chi\), bound the fourth or higher trace of
> \[
> P_T(\mathsf K_\chi\otimes\mathsf K_\chi)P_T^*
> \]
> with the original row weights, obtaining the random-matrix operator scale
> \(O(p)\) in the unweighted root-injective model.

Any proof of that target immediately feeds (12).

## 9. Verdict

The live incidence closure has now been reduced to a precise spectral
statement:

\[
\boxed{
\text{principal }nN
\quad\Longleftarrow\quad
\text{root-scale exact-}T\text{ tensor mixing }(11).
}
\]

The known \(N^{5/3}\) bound is not a sign that one more reference is needed.
It is the ceiling of the present codegree-only information.

The next fixed-power gain must come from the actual shared-character B09
tensor on the exact transition space, or from a new arithmetic label that
makes the same mixing visible combinatorially.

**Main scalar eighth remains OPEN.**
