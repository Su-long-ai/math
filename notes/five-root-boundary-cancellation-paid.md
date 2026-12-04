# Boundary-cancellation charts of the high-center derivative routing are fifth-scale

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved absolute fifth-scale payment for the boundary-degenerate target-pair charts left after the q-side lambda supplier. Combined with \`five-root-split-additive-components-paid.md\`, this removes geometric split, self high-order zero, and cross one-port denominator cancellation as local obstructions. What remains is the global incidence/weight transfer from a high-center family to the paid base-pair corpus; scalar eighth remains OPEN.

## 1. Setup

Work with two target edges
\[
E=(d_1,d_2),\qquad F=(e_1,e_2)
\]
in the high-center cross-base derivative comparison.  A target chord is
\[
d=(a,v),
\qquad
r=a-v,
\qquad
Q_d=Q_\kappa(a,v).
\]

The exact one-port multiplicative coordinate is
\[
\nu(c,d)
=
\frac{
(a-x)Q_\kappa(a,x)\,(jQ_d-rQ_c)
}{
jQ_c\bigl((a-x)Q_\kappa(v,y)-(v-y)Q_\kappa(a,x)\bigr)
}.
\tag{1}
\]

All root-repeat, zero-gap and signed-score-alias charts are already removed
by the bank-first globally q-root/q-score injective reduction on current
main.

The previous note pays every nonvertical common component unless a boundary
zero/pole in (1) is cancelled.  We now pay those cancellations.

## 2. The self zero is simple except on a unary derivative-critical lane

Fix one target chord
\[
d=(a,v)
\]
and use gap-sum coordinates
\[
r=a-v,\qquad t=a+v.
\]

Restrict the source chord to the same-gap line
\[
j=r.
\]
After cancelling the removable self singularity in (1), one obtains
\[
\boxed{
\nu(c,d)
=
\frac{
(s-t)\,
\bigl(
4\kappa+3r^2+3rs+3rt+s^2+st+t^2
\bigr)
}{
2r(4\kappa+r^2+3s^2)
}.
}
\tag{2}
\]

At the literal boundary point
\[
s=t,
\]
the second numerator factor equals
\[
\boxed{
4(3a^2+\kappa)
=
4P_\kappa'(a).
}
\tag{3}
\]

Thus the self zero can fail to be simple there only when
\[
P_\kappa'(a)\equiv0\pmod q.
\tag{4}
\]

At the reflected boundary
\[
s=-t,
\]
the corresponding factor is
\[
\boxed{
4Q_\kappa(a,-v).
}
\tag{5}
\]
But
\[
P_\kappa(a)+P_\kappa(v)
=(a+v)Q_\kappa(a,-v).
\]
On the one-sign, nonzero-score, globally signed-score-injective support,
(5) cannot vanish modulo \(q\) for a live distinct chord.

Hence only (4) survives.

For a fixed q-root-injective support, (4) selects at most two root residues,
hence \(O_P(1)\) actual endpoints.  Across the whole root-scale q-bank, a
nonzero exact integer \(P_\kappa'(a)\) has only \(O_P(1)\) eligible q
divisors; exact roots of \(P_\kappa'\) are a fixed \(O_P(1)\) set and may
be removed once globally.

So the self-high-order chart already has one full root saving.

## 3. Cross-denominator cancellation is a proper four-root polynomial

At the literal \(d_1=(a_1,v_1)\) boundary, the remaining denominator factor
of \(\nu(c,d_2)\), \(d_2=(a_2,v_2)\), becomes
\[
\boxed{
\mathcal D_+(d_1,d_2)
=
(a_2-a_1)Q_\kappa(v_2,v_1)
-
(v_2-v_1)Q_\kappa(a_2,a_1).
}
\tag{6}
\]

At the reflected boundary source chord
\[
(-v_1,-a_1)
\]
it becomes
\[
\boxed{
\mathcal D_-(d_1,d_2)
=
(a_2+v_1)Q_\kappa(v_2,-a_1)
-
(v_2+a_1)Q_\kappa(a_2,-v_1).
}
\tag{7}
\]

Both are bounded-degree integer polynomials in the four literal target
roots.

More strongly, after fixing
\[
a_1,v_1,a_2,
\]
equation (6) is quadratic in \(v_2\) with leading coefficient
\[
a_2-a_1.
\]
Root privacy makes this coefficient nonzero on the live chart.

Equation (7) is quadratic in \(v_2\) with leading coefficient
\[
a_2+v_1,
\]
which is nonzero on the positive one-sign physical tail.

Therefore
\[
\boxed{
\#\{(a_1,v_1,a_2,v_2)\in A^4:
\mathcal D_\pm=0\}
\ll_P n^3.
}
\tag{8}
\]

The same conclusion holds modulo each clean root-scale \(q\): because the
retained physical roots are globally q-injective, either the direct
quadratic argument or product-set Schwartz--Zippel gives \(O_P(n^3)\)
physical target-chord pairs satisfying
\[
\mathcal D_\pm\equiv0\pmod q.
\]

## 4. Tangency to the self-denominator zero line is also a proper target polynomial

The only remaining way for a self zero to cancel along an additive common
component is that the component is tangent to the first-order zero line of
the one-port denominator.

At the literal boundary \(c=d_1=(a_1,v_1)\), perturb
\[
x=a_1+\delta x,\qquad y=v_1+\delta y.
\]
The last denominator factor in (1) has linear part
\[
\boxed{
-P_\kappa'(v_1)\,\delta x
+
P_\kappa'(a_1)\,\delta y.
}
\tag{9}
\]

Hence the dangerous tangent direction is represented by
\[
(\delta x,\delta y)
=
\bigl(P_\kappa'(a_1),P_\kappa'(v_1)\bigr).
\tag{10}
\]

Let
\[
G(j,s;\mathbf d,\kappa)=0
\]
be the denominator-cleared additive equality of the two target edges.
Since
\[
\delta j=\delta x-\delta y,\qquad
\delta s=\delta x+\delta y,
\]
the tangency condition is the bounded-degree target polynomial
\[
\boxed{
\mathcal T(\mathbf d,\kappa)
=
G_j(r_1,t_1)
\bigl(P_\kappa'(a_1)-P_\kappa'(v_1)\bigr)
+
G_s(r_1,t_1)
\bigl(P_\kappa'(a_1)+P_\kappa'(v_1)\bigr)
=0.
}
\tag{11}
\]

This is not a formal identity for any fixed depressed cubic.

The exact regression
\[
\texttt{experiments/five_root_derivative_boundary_tangent.py}
\]
uses the target gap-sum data
\[
(2,12),\ (5,17),\ (8,24),\ (9,29)
\]
and obtains
\[
\boxed{
\mathcal T=62187264
}
\tag{12}
\]
identically in \(\kappa\).

Thus the universal cleared target polynomial in (11) is nonzero over
\(\mathbf Q\) for every fixed rational/integral \(\kappa\).  Outside a fixed
finite set of coefficient primes it remains nonzero modulo \(q\).

Consequently, on a globally q-root-injective physical support,
\[
\boxed{
\#\{\mathbf d\in A^4:
\mathcal T(\mathbf d,\kappa)\equiv0\pmod q\}
\ll_P n^3.
}
\tag{13}
\]

## 5. Internal boundary zeros are already lambda suppliers

At a \(d_1\) boundary, the “other” target chord \(d_2\) can also make the
numerator of \(\nu(c,d_2)\) vanish.

On the globally root/score clean support, the only live mechanism is
\[
\lambda_q(d_2)=\lambda_q(d_1),
\qquad
\lambda_q(d)=Q_\kappa(d)/\operatorname{gap}(d).
\tag{14}
\]

This is not a bad chart.  It is exactly the q-side five-root supplier:
after one source record fixes \(\lambda_q\) and one target root \(a\) is
exposed, its mate solves
\[
v^2+(a+\lambda)v+(a^2+\kappa-\lambda a)\equiv0\pmod q.
\]
There are at most two q-residue roots and hence \(O(1)\) retained physical
mates.

Thus (14) is paid by decoding, not by the boundary count.

## 6. Aggregate q-bank cost of the proper boundary polynomials

Consider any one of the proper integer target polynomials
\[
\mathcal D_+,\quad
\mathcal D_-,\quad
\mathcal T,\quad
P_\kappa'(a_1).
\]

For a physical target-chord tuple on which its exact integer value is
nonzero, only \(O_P(1)\) root-scale bank primes can divide that
polynomial-height integer.

For the exact-zero branch, ordinary characteristic-zero
Schwartz--Zippel/direct degree counting gives the same one-root saving:
\[
O_P(n^3)
\]
target-chord quadruples, and that branch is removed **once globally** before
any q-sum.

Therefore the aggregate number of
\[
(q,\text{ target-chord pair})
\]
labels on every proper boundary-cancellation lane is
\[
\boxed{
M^{o(1)}n^3.
}
\tag{15}
\]

No q-bank factor is lost.

## 7. Restore the two complete same-level outer records

One selected target chord belongs to each of two physical four-root records
at the same exact scalar level.

After their four selected roots are fixed, choose the companion ordered pair
of the first record freely:
\[
\le n^2
\]
choices.  This determines the exact scalar level.

The companion pair of the second record then has one prescribed exact binary
pair score.  The uniform exact pair-score fibre theorem gives
\[
M^{o(1)}
\]
actual ordered completions, including the transformed zero-score case.

Thus every \(O(n^3)\) selected-chord carrier above lifts to at most
\[
\boxed{
M^{o(1)}n^5
}
\tag{16}
\]
underlying original same-level eight-root pairs.

Extra root privacy, p/q row marks, high-center attachments and derivative
decorations only restrict the underlying pair set.  The original scalar
eighth counts an underlying eight-root pair once, so an arbitrary number of
auxiliary center witnesses does not multiply the absolute deletion (16).

## 8. Local high-center derivative frontier after this payment

For one q-exceptional base-pair edge produced by the dense target-resultant
graph:

* vertical common component -> q-gap five-root supplier;
* nonvertical component, split or nonsplit, on the clean boundary ->
  q-lambda five-root supplier;
* internal lambda collision -> the same q-lambda supplier;
* self high-order, tangent, or cross-denominator cancellation ->
  absolute \(M^{o(1)}n^5\) global deletion by this note;
* root/score/zero-gap aliases -> already removed by the bank-first clean
  support.

Therefore there is no remaining **local algebraic boundary chart** in the
cross-base derivative-resultant routing.

The remaining issue is global incidence bookkeeping:

> a high-center family creates a \(K^{2-o(1)}\) corpus of base-pair edges
> which are now individually either five-root-decodable or globally
> fifth-scale exceptional.  Convert that dense paid base-pair corpus into
> a bound for the original high-center center/outer-edge mass, with the
> exact original row weights and overlap multiplicities retained.

That aggregation step, rather than another modular decoder or another
boundary classification, is the current P0.
