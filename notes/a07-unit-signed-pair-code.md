# A07 — signed and quantitatively separated A03 pair code at unit levels

**Status: PROVED reduction.**  This is specific to
\[
\tau=\pm1
\]
on the canonical one-sign tail.  It combines the double-unimodular
outer-inner geometry, the excess-scale lower-moment escape, and A03's
nondegenerate pair code.

## 1. Hadamard coordinates and the sign of the square defect

Sort a unit record
\[
a<b<c<d
\]
and orient
\[
\epsilon=f(a)+f(d)-f(b)-f(c)\in\{\pm1\}.
\]
Put adjacent gaps
\[
p=b-a,\quad q=c-b,\quad r=d-c,
\]
and
\[
k=p-r=-h>0.
\]
The unit gap-orientation theorem gives \(k>0\).

Introduce the positive Hadamard coordinates
\[
T=a+b+c+d,
\]
\[
X=p+r,
\qquad
Y=p+r+2q.
\]
Since
\[
4a=T-k-X-Y,
\]
we have
\[
\boxed{T>X+Y+k.}
\tag{1}
\]

Let
\[
Q=a^2-b^2-c^2+d^2
\]
be the ordinary square defect.  The Hadamard polarization identity is
\[
\boxed{
2Q=XY-kT.
}
\tag{2}
\]

The depressed cubic unit equation becomes
\[
\boxed{
16\epsilon
=
-k\bigl(3T^2+k^2+16\kappa+3X^2+3Y^2\bigr)
+6TXY.
}
\tag{3}
\]

After enlarging the fixed canonical tail by another \(O_P(1)\) roots if
necessary,
\[
\boxed{Q<0.}
\tag{4}
\]

Indeed suppose \(Q\ge0\).  By (2),
\[
XY\ge kT.
\]
Then (3) gives
\[
16\epsilon
\ge
k\left[
3(T^2-X^2-Y^2)-k^2-16\kappa
\right].
\tag{5}
\]
But from
\[
T=X+Y+k+4a
\]
we have
\[
T^2-X^2-Y^2
\ge
(k+4a)^2.
\]
Hence the right side of (5) is larger than 16 in absolute positive
direction once \(a\) lies beyond a fixed \(P\)-dependent threshold,
contradicting \(\epsilon=\pm1\).

Thus every surviving unit record satisfies
\[
\boxed{
h<0,\qquad Q<0.
}
\tag{6}
\]

The earlier primitive theorem also gives
\[
(h,Q)=1.
\]

## 2. Excess-scale row separation inside a bad unit level

Let a unit level contain
\[
m\ge n^{1+\delta}
\]
records at \(M\asymp n^2\), and use the balanced annulus scale
\[
H=\frac{m}{M^\varepsilon n}
=n^{\delta-o(1)}.
\tag{7}
\]
After the one-record deletions already recorded in the annulus,
\[
h<-H,\qquad Q<-H.
\tag{8}
\]

The pointwise fixed-row bounds are
\[
m_{\tau,h}\ll M^\eta n,
\qquad
m_{\tau,Q}\ll M^\eta n.
\tag{9}
\]
Therefore the number of ordered record pairs with
\[
|h-h'|\le H
\]
is at most
\[
M^\eta m n(2H+1)
=o(m^2)
\tag{10}
\]
after choosing the intermediate \(\eta\ll\varepsilon\).  The same holds
with \(Q\) in place of \(h\).

Hence a family of
\[
\boxed{(1-o(1))m^2}
\tag{11}
\]
ordered record pairs satisfies simultaneously
\[
h,h'<-H,\qquad |h-h'|>H,
\tag{12}
\]
\[
Q,Q'<-H,\qquad |Q-Q'|>H.
\tag{13}
\]

## 3. A03's two pair-code coordinates are polynomially large

For the depressed cubic, A03's square coordinate is
\[
X_{\rm A03}=3Q,
\]
and its second pair-code coordinate is
\[
V=X_{\rm A03}^2-X_{\rm A03}'^2
=
9(Q^2-Q'^2).
\]
Using (13),
\[
\boxed{
|V|
=
9|Q-Q'||Q+Q'|
>
18H^2.
}
\tag{14}
\]
In particular the old \(Q'=-Q\) zero branch is impossible on the unit
sector; \(V=0\) means exactly \(Q'=Q\).

A03's first pair-code coordinate is
\[
U=C_\tau(h)-C_\tau(h'),
\]
where in depressed coordinates
\[
C_\tau(x)=3x^4+12\kappa x^2-12\tau x.
\tag{15}
\]
For \(x\le-H\) and \(H\) beyond a fixed \(P\)-dependent threshold,
\[
|C_\tau'(x)|
=
|12x^3+24\kappa x-12\tau|
\gg_P H^3.
\]
The mean value theorem and (12) therefore give
\[
\boxed{
|U|\gg_P H^4.
}
\tag{16}
\]

Thus almost every ordered pair in a bad unit level lies in the
quantitatively nondegenerate A03 regime
\[
\boxed{
|U|\gg H^4,\qquad |V|\gg H^2.
}
\tag{17}
\]

The exact pair-code theorem still gives
\[
\#\{(r,r'):(\tau,U,V)\text{ fixed},\ UV\ne0\}
\ll M^\eta.
\tag{18}
\]
Therefore the near-quadratic A03 code support of a bad unit level is not
merely nonzero; it stays polynomially far from both coordinate axes.

## 4. Resultant-difference interface

A03's exact diagonal projection is
\[
36(\mathcal R-\mathcal R')=U+V.
\tag{19}
\]
The present theorem does not rule out cancellation between the much larger
\(U\)-scale and the \(V\)-scale in every exponent regime.  The existing A07
generic-pair normal form separately removes small
\[
|\mathcal R-\mathcal R'|.
\]

The useful new input is instead directional: on unit levels both
lower-moment variables have one fixed sign, so the two zero-code branches
are gone and the surviving pair code occupies a definite polynomial annulus
in the \((U,V)\)-plane.

This is the natural pointwise interface for any future incidence theorem on
the A03 code.
