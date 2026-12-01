# A07 — outer-inner adjacent-gap norm fibres

**Status: PROVED pointwise fixed-level theorem.**  This applies to the
outer-inner sign sector of any nonzero depressed cubic level.  It does not
close the full generic fixed-level target, but gives a new near-injective
two-coordinate code whose resonance is target-sized.

Work on the canonical one-sign tail with
\[
f(u)=u^3+\kappa u.
\]
Sort the four physical roots
\[
a<b<c<d
\]
and consider the outer-inner sign pattern
\[
\tau=f(a)+f(d)-f(b)-f(c)\ne0.
\tag{1}
\]

Put the adjacent physical gaps
\[
p=b-a>0,\qquad q=c-b>0,\qquad r=d-c>0,
\tag{2}
\]
and the ordinary defect
\[
h=a-b-c+d=r-p.
\tag{3}
\]

Let
\[
\mathfrak q=a^2-b^2-c^2+d^2
\]
be the ordinary square defect and
\[
\mathcal R=(a-b)(a-c)(d-b)(d-c)
\]
the four-point resultant.

## 1. Symmetric exterior-gap coordinates

Define
\[
X=p+r=2p+h,
\tag{4}
\]
\[
Y=(p+q)+(q+r)=2(p+q)+h.
\tag{5}
\]
Then
\[
4pr=X^2-h^2,
\]
\[
4(p+q)(q+r)=Y^2-h^2.
\]
Hence
\[
\boxed{
16\mathcal R=(X^2-h^2)(Y^2-h^2).
}
\tag{6}
\]

The depressed-cubic four-point identity is
\[
12\mathcal R
=
h^4+4\kappa h^2+3\mathfrak q^2-4\tau h.
\tag{7}
\]

Substituting (6) into (7) gives
\[
3(X^2-h^2)(Y^2-h^2)
=
4h^4+16\kappa h^2+12\mathfrak q^2-16\tau h.
\]
Equivalently
\[
\boxed{
3(X^2-h^2)Y^2-12\mathfrak q^2
=
h(3hX^2+h^3+16\kappa h-16\tau).
}
\tag{8}
\]

Since
\[
X^2-h^2=4p(p+h)=4pr>0,
\]
the left side is a binary quadratic norm in
\[
(Y,\mathfrak q)
\]
once \((\tau,h,p)\) is fixed.

## 2. Nonresonant fixed \((\tau,h,p)\) fibres are subpower

Define the resonance numerator
\[
\mathcal N_{\tau,\kappa}(h,p)
=
h(3hX^2+h^3+16\kappa h-16\tau),
\qquad
X=2p+h.
\tag{9}
\]

Assume
\[
\mathcal N_{\tau,\kappa}(h,p)\ne0.
\tag{10}
\]
Equation (8), or after dividing by 12 when integral,
\[
pr\,Y^2-\mathfrak q^2
=
\mathcal N_{\tau,\kappa}(h,p)/12,
\tag{11}
\]
has
\[
O_{P,\eta}(M^\eta)
\]
integer solutions \((Y,\mathfrak q)\) in the physical polynomial-height
box.  This is the standard uniform binary quadratic norm estimate.  If
\(pr\) is a square the form splits and ordinary divisor counting gives the
same bound; otherwise it is a genuine quadratic norm.

Each \(Y\) fixes
\[
q=\frac{Y-h}{2}-p.
\tag{12}
\]
When \(h\ne0\), the square defect identity
\[
\mathfrak q
=
h^2+4hp+2hq+2ha+2p^2+2pq
\tag{13}
\]
then fixes the base root \(a\) uniquely.

Thus
\[
\boxed{
m^{\rm nr}_{\tau,h,p}
\ll_{P,\eta}M^\eta.
}
\tag{14}
\]

The same conclusion holds for an arbitrary marked subfamily.

## 3. The h=0 resonance is divisor-sized

If
\[
h=0,
\]
then
\[
r=p.
\]
The fixed level is the difference of two equal-length cubic chord
increments:
\[
\tau
=
[f(c+p)-f(c)]-[f(a+p)-f(a)].
\]
The linear term \(\kappa u\) cancels, and exact expansion gives
\[
\boxed{
\tau
=
3p(c-a)(c+a+p).
}
\tag{15}
\]

Therefore \(p\) is a signed divisor of \(\tau/3\), and after fixing \(p\)
the two positive factors
\[
c-a,\qquad c+a+p
\]
form a factorization of \(\tau/(3p)\).  Hence the entire \(h=0\) sector has
only
\[
\boxed{
O_{P,\eta}(M^\eta)
}
\tag{16}
\]
records.  If the signs are incompatible there are none.

## 4. Every other homogeneous norm resonance is target-sized

Now assume
\[
h\ne0
\]
and
\[
\mathcal N_{\tau,\kappa}(h,p)=0.
\]
Then
\[
\boxed{
h(3X^2+h^2+16\kappa)=16\tau.
}
\tag{17}
\]

Consequently
\[
h\mid16\tau.
\]
There are only \(M^{o(1)}\) possible \(h\)'s.  For each \(h\), (17) fixes
\(X^2\), hence gives at most two values of \(X\) and therefore at most two
values of
\[
p=(X-h)/2.
\]
Thus only
\[
M^{o(1)}
\]
resonant \((h,p)\)-pairs occur on the whole fixed level.

For one fixed \((h,p)\), choose the actual left endpoint
\[
a\in A
\]
in at most \(n\) ways.  Then
\[
b=a+p
\]
is forced and the right gap
\[
r=p+h
\]
is fixed.  The scalar equation becomes
\[
f(c+r)-f(c)
=
f(a+p)-f(a)+\tau,
\tag{18}
\]
a genuine quadratic equation in \(c\), hence has at most two integer
solutions.  Therefore every resonant \((h,p)\)-fibre has size \(O(n)\).

Summing all resonances gives
\[
\boxed{
m^{\rm res}_{\tau,\mathrm{outer-inner}}
\ll_{P,\eta}M^\eta n.
}
\tag{19}
\]

## 5. Adjacent-gap dispersion on a bad level

After deleting the target-sized resonance (19), every fixed pair
\[
(h,p)
\]
has subpower multiplicity.  Thus if the outer-inner sector of one nonzero
level contains
\[
m\ge n^{1+\delta}
\]
records, then a surviving family of size \(m-O(M^\eta n)\) realizes
\[
\boxed{
M^{-o(1)}m
}
\tag{20}
\]
distinct exact adjacent-gap codes
\[
(h,p).
\]

The symmetric statement with the right exterior gap \(r\) follows from
\[
r=p+h.
\]

At the unit levels \(\tau=\pm1\), the double-unimodular theorem additionally
gives
\[
(h,p)=1
\]
and the complete primitive \((h,\mathfrak q,\mathcal R)\) structure.

## 6. Why this is different from the earlier product codes

The A07 product coordinates \(A,B,C\) are quadratic products of role gaps.
The present coordinate
\[
(h,p)
\]
retains one **ordered physical adjacent gap** and the signed imbalance of
the two exterior gaps.

The proof uses the resultant surface to convert the remaining variables
into a binary norm.  It is therefore compatible with the excess-scale
all-six separation and with the homogeneous-cycle normal form: on a bad
level, almost every cycle edge can be required to carry a distinct
\((h,p)\) code as well after only a subpower proper-color thinning.

No global fixed-level bound is claimed.
