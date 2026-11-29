# Four-point cubic resultant invariant

This is an exact algebraic lemma for one ordered four-point block
\[
(a,b;c,d).
\]

It is independent of the unrecovered private notation and can be used as a clean interface for later Lean work.

## 1. Three defects and the cross resultant

Define
\[
h=(a+b)-(c+d),
\]
\[
q=(a^2+b^2)-(c^2+d^2),
\]
\[
\ell=(a^3+b^3)-(c^3+d^3),
\]
and
\[
R=(a-c)(a-d)(b-c)(b-d).
\]

Then
\[
\boxed{h^4+3q^2-4h\ell=12R.}
\tag{1}
\]

Thus the single quantity
\[
\Delta(h,q,\ell):=h^4+3q^2-4h\ell
\]
is exactly twelve times the four-cross-difference resultant.

In particular, if all four cross-side differences are nonzero, then
\[
\Delta(h,q,\ell)\ne0.
\]

This is the precise algebra behind the product
\[
12(a-c)(a-d)(b-c)(b-d)
\]
that appeared in the recovered Goldbach research.

## 2. Elementary derivation

Let
\[
S=a+b,\quad T=c+d,\quad p=ab,\quad r=cd.
\]
Then
\[
h=S-T,
\]
\[
q=(S^2-2p)-(T^2-2r),
\]
\[
\ell=(S^3-3pS)-(T^3-3rT).
\]

Also
\[
R=(a^2-(c+d)a+cd)(b^2-(c+d)b+cd).
\]

Expanding the right hand side in the symmetric variables \(S,T,p,r\), and eliminating \(p-r\) using the formula for \(q\), gives (1).

A second useful derivation uses internal pair differences
\[
u=a-b,\qquad v=c-d.
\]
Writing
\[
a=\frac{S+u}{2},\quad b=\frac{S-u}{2},\quad
c=\frac{T+v}{2},\quad d=\frac{T-v}{2},
\]
the four cross differences are
\[
\frac{h+u-v}{2},\quad
\frac{h+u+v}{2},\quad
\frac{h-u-v}{2},\quad
\frac{h-u+v}{2}.
\]
Hence
\[
16R=(h+u-v)(h+u+v)(h-u-v)(h-u+v).
\]

## 3. Translation invariance

Translate all four endpoints by an integer \(t\):
\[
(a,b,c,d)\mapsto(a+t,b+t,c+t,d+t).
\]

Then
\[
h'=h,
\]
\[
q'=q+2th,
\]
\[
\ell'=\ell+3tq+3t^2h.
\]

Consequently
\[
h'^4+3q'^2-4h'\ell'
=
h^4+3q^2-4h\ell,
\]
as it must, since every cross difference and hence \(R\) is translation-invariant.

This is useful conceptually: \(R\) records the translation-free shape of the block, while \(q\) fixes its position once \(h\ne0\).

## 4. Divisor bound for a fixed \((h,q,\ell)\) fiber

Assume
\[
h\ne0,\qquad R\ne0.
\]

Equation (1) fixes
\[
R=\frac{h^4+3q^2-4h\ell}{12}.
\]

Put
\[
x_1=a-c,\quad x_2=a-d,\quad x_3=b-c,\quad x_4=b-d.
\]
Then
\[
x_1x_2x_3x_4=R
\]
and
\[
x_1+x_4=x_2+x_3=h.
\]

There are at most a divisor-type number of ordered signed quadruples
\[
(x_1,x_2,x_3,x_4)
\]
with product \(R\): for each \(\eta>0\),
\[
O_\eta(|R|^\eta).
\]

For one such cross-difference shape, all endpoint quadruples differ by a common translation. Since under translation
\[
q\mapsto q+2th
\]
and \(h\ne0\), the prescribed value of \(q\) allows at most one integer translation.

Therefore
\[
\boxed{
\#\{(a,b,c,d): (h,q,\ell)\text{ fixed},\ hR\ne0\}
\ll_\eta |R|^\eta.
}
\]

For endpoints in \([1,M]\), \(|R|\le M^4\), so after rescaling \(\eta\),
\[
\boxed{
\#\text{fiber}(h,q,\ell)\ll_\eta M^\eta.
}
\tag{2}
\]

This is a very short route to the local divisor-type multiplicity.

## 5. A second exact local parameterization

Keep the internal differences
\[
u=a-b,\qquad v=c-d,
\]
and write \(S=T+h\).

Using
\[
a^3+b^3=\frac{S^3+3Su^2}{4},
\qquad
c^3+d^3=\frac{T^3+3Tv^2}{4},
\]
one obtains
\[
\boxed{
4\ell
=
3hT^2
+3(h^2+u^2-v^2)T
+h^3+3hu^2.
}
\tag{3}
\]

Hence, when \(h\ne0\), fixing
\[
(h,u,v,\ell)
\]
leaves at most two possible values of \(T\), and therefore at most two endpoint quadruples.

This may be a cleaner Lean lemma than the divisor-factorization route when the preceding reduction already fixes the two internal chord differences.

## 6. Why this does not yet solve the global residual

The global eight-variable problem does not fix both lower defects \(h\) and \(q\). Summing the local bound (2) over all possible \(h\) or \(q\) can reintroduce precisely the ambient \(M\)-loss that the current Goldbach residual is trying to avoid.

So (1)--(3) are not the final estimate. Their value is that they identify exactly where the remaining entropy lives:

- the shape invariant \(R\);
- the ordinary defect \(h\);
- the square defect \(q\).

Any successful global argument has to control the distribution of these invariants jointly, rather than bounding every fiber separately.
