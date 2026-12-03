# C02 checkpoint — fixed-boundary two-source quotient holonomy has bounded vertical codegree

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED generic vertical codegree + finite resonance classification. Scalar eighth remains OPEN.

This is the direct successor to main commit \`0301e7c6\`.

For one fixed source chord \(c=(x,y)\), one graph-boundary root \(z\), and
the actual physical B09 quotient phase
\[
\theta=\lambda/\mu,
\]
main proves that the target companion \(w\) has fibre at most two at one
fixed phase value.

The HS fourth trace needs the two-source version: fix distinct source chords
\(c_1,c_2\), the same boundary root \(z\), and one quotient
\[
\Theta_0=
\theta(c_2;z,w)/\theta(c_1;z,w).
\]
The theorem below proves that, away from at most two exceptional boundary
roots per source, the companion fibre is at most four unless \(c_2\) belongs
to an absolute finite resonance menu of size at most four determined by
\((c_1,z)\).

Thus the fixed-boundary off-diagonal one-character mask has bounded
vertical codegree; there is no hidden \(n\)-sized companion fibre.

## 1. Reduced quadratic-over-quadratic phase

Work with
\[
P_\kappa(X)=X^3+\kappa X
\]
on the live positive-tail B09 chart.

For a fixed source
\[
c=(x,y),\qquad x\ne y,
\]
and fixed boundary
\[
z\ne x,y,
\]
main \`0301e7c6\` writes
\[
\theta(c;z,w)
=
C_{x,y,z}\frac{N_{x,y,z}(w)}{D_{x,y,z}(w)},
\tag{1}
\]
where the source-boundary scalar \(C_{x,y,z}\ne0\) is irrelevant below and
\[
\begin{aligned}
N(w)
={}&
(y-x)w^2\\
&+
(-\kappa-x^2-xy-xz-y^2+yz)w\\
&+
(-\kappa x+\kappa y+\kappa z+x^2z+xyz-xz^2+y^2z+yz^2),
\end{aligned}
\tag{2}
\]
\[
\begin{aligned}
D(w)
={}&
(z-x)w^2\\
&+
(-\kappa-x^2-xy-xz+yz-z^2)w\\
&+
(-\kappa x+\kappa y+\kappa z+x^2y-xy^2+xyz+y^2z+yz^2).
\end{aligned}
\tag{3}
\]

Because
\[
x\ne y,\qquad z\ne x,
\]
both are genuine quadratics.

## 2. Exact common-factor locus

A direct resultant computation gives
\[
\boxed{
\begin{aligned}
\operatorname{Res}_w(N,D)
={}&
-3(x-y)(x-z)(y-z)^2(y+z)\,\mathcal E(x,y,z),
\end{aligned}
}
\tag{4}
\]
where
\[
\boxed{
\begin{aligned}
\mathcal E(x,y,z)
={}&
2\kappa x-\kappa y-\kappa z
+2x^3+xy^2-2xyz+xz^2-y^2z-yz^2.
\end{aligned}
}
\tag{5}
\]

On the live positive tail,
\[
x,y,z>0,
\]
so
\[
y+z\ne0.
\]
The other displayed linear factors in (4) are excluded by the live
distinct-root chart.

Hence the only new common-factor condition is
\[
\mathcal E(x,y,z)=0.
\tag{6}
\]

For fixed source \((x,y)\), (5) is a genuine quadratic in \(z\), with
leading coefficient
\[
x-y\ne0.
\]
Therefore
\[
\boxed{
\#\{z:\gcd(N_{x,y,z},D_{x,y,z})\ne1\}\le2
}
\tag{7}
\]
after the already-excluded shared-root boundaries are removed.

Call these at most two roots the **exceptional boundary menu**
\[
\mathcal Z_{\rm exc}(c).
\]

## 3. Two projective coefficient invariants

Assume
\[
z\notin\mathcal Z_{\rm exc}(c).
\]
Then \(N,D\) are coprime genuine quadratics.

Write the source in midpoint-gap coordinates
\[
x=m+\frac j2,\qquad y=m-\frac j2,
\qquad j\ne0.
\]

Normalize \(N\) by its leading coefficient.  Its middle coefficient ratio is
\[
\boxed{
U
=
\frac{\kappa+x^2+xy+xz+y^2-yz}{x-y}.
}
\tag{8}
\]
The constant coefficient ratio is not independent:
\[
\boxed{
\frac{[w^0]N}{[w^2]N}
=
\kappa+2z^2-zU.
}
\tag{9}
\]

Thus the projective numerator polynomial is completely determined by the
single scalar \(U\).

Normalize \(D\) by its leading coefficient.  Its middle coefficient ratio is
\[
\boxed{
V
=
\frac{\kappa+x^2+xy+xz-yz+z^2}{x-z}.
}
\tag{10}
\]

The pair
\[
(U,V)
\]
will be enough to recover the source up to absolute finite multiplicity.

## 4. Fixed \((U,V,z)\) has at most four source chords

The definitions (8), (10) are equivalent to the two conics
\[
\boxed{
x^2+xy+y^2+xz-yz+\kappa-U(x-y)=0,
}
\tag{11}
\]
\[
\boxed{
x^2+xy+xz-yz+z^2+\kappa-V(x-z)=0.
}
\tag{12}
\]

Subtracting gives
\[
\boxed{
y^2+(V-U)x+Uy-z^2-Vz=0.
}
\tag{13}
\]

### Case 1: \(U\ne V\)

Equation (13) determines
\[
x=
\frac{-y^2-Uy+z^2+Vz}{V-U}.
\tag{14}
\]

Substitute (14) into (12).  After clearing the nonzero constant
\((V-U)^2\), the resulting equation is a polynomial in \(y\) of degree
exactly four: its leading term comes from \(x^2\) and is
\[
y^4.
\]
Therefore there are at most four source pairs \((x,y)\).

### Case 2: \(U=V\)

Equation (13) factors:
\[
y^2+Uy-z^2-Uz
=
(y-z)(y+z+U).
\tag{15}
\]
The live chart excludes \(y=z\), so
\[
y=-z-U
\]
is fixed.  Equation (12) is then quadratic in \(x\), leaving at most two
sources.

Hence uniformly
\[
\boxed{
\#\{(x,y): U,V,z\text{ fixed and live}\}\le4.
}
\tag{16}
\]

## 5. Classification of constant two-source quotient holonomy

Let
\[
c_i=(x_i,y_i),\qquad i=1,2,
\]
be two live source chords at the same boundary \(z\), and assume
\[
z\notin
\mathcal Z_{\rm exc}(c_1)\cup
\mathcal Z_{\rm exc}(c_2).
\tag{17}
\]

Then both rational functions
\[
f_i(w)=N_i(w)/D_i(w)
\]
are reduced quadratic-over-quadratic functions.

Suppose
\[
f_2(w)/f_1(w)
\]
is constant in \(w\).

Uniqueness of reduced numerator/denominator representations implies
\[
N_2\propto N_1,
\qquad
D_2\propto D_1.
\tag{18}
\]
Therefore the projective invariants agree:
\[
U_2=U_1,\qquad V_2=V_1.
\tag{19}
\]

By (16), for fixed \((c_1,z)\) there are at most four total source chords
with these invariants.  Thus:

\[
\boxed{
\text{for fixed generic }(c_1,z),
\text{ at most three distinct }c_2
\text{ can make }f_2/f_1\text{ constant}.
}
\tag{20}
\]

The source-boundary scalar \(C_{x,y,z}\) in (1) only changes the value of
the constant ratio, not the classification.

## 6. Generic prescribed-ratio companion fibre is at most four

Fix distinct sources \(c_1,c_2\), a common boundary \(z\) satisfying
(17), and prescribe one nonzero phase quotient
\[
\Theta_0
=
\frac{\theta(c_2;z,w)}
     {\theta(c_1;z,w)}.
\]

After absorbing the fixed source-boundary scalars, every solution satisfies
\[
\boxed{
N_2(w)D_1(w)
-
C_0D_2(w)N_1(w)
=
0
}
\tag{21}
\]
for one fixed nonzero constant \(C_0\).

The left side has degree at most four.

If \(c_2\) is outside the finite resonance menu (20), then (21) is not the
zero polynomial.  Therefore
\[
\boxed{
\#\left\{
w:
\frac{\theta(c_2;z,w)}
     {\theta(c_1;z,w)}
=\Theta_0
\right\}
\le4.
}
\tag{22}
\]

This is the desired vertical codegree.

## 7. Exceptional boundary bookkeeping

For each fixed source \(c\), only at most two boundary roots belong to
\[
\mathcal Z_{\rm exc}(c).
\]

Thus the common-factor failure is sparse in the **boundary coordinate**,
not a broad target-row family.

In any weighted port operator with atom cap \(\beta\), these exceptional
source-boundary cells can be separated before applying (22).  No claim is
made here that their positive mass is automatically target-scale under
arbitrary weights; the exact HS normalization should charge them with the
existing fixed-boundary mass/atom cap.

The important point is that they are an explicit two-boundary menu per
source, rather than an unclassified positive-dimensional phase resonance.

## 8. Character-Hilbert \(S_4\) consequence on the generic boundary chart

Let a fixed boundary \(z\) define a port matrix
\[
A_\chi(c,z)
=
\sum_w
a_{c,z,w}\chi(\theta(c;z,w)),
\]
with arbitrary Hilbert-valued coefficients.

Expanding the character-averaged fourth trace imposes
\[
\frac{\theta(c_2;z,w_2)}
     {\theta(c_1;z,w_2)}
=
\frac{\theta(c_2;z,w_1)}
     {\theta(c_1;z,w_1)}.
\tag{23}
\]

For source pairs outside:
- the at-most-two exceptional boundaries of either source; and
- the at-most-three constant-ratio source partners (20),

fixing \(c_1,c_2,z,w_1\) leaves at most four \(w_2\) by (22).

Thus the generic fixed-boundary one-character \(S_4\) mask has absolute
physical codegree at most four.

This is exactly the missing off-diagonal companion control identified in
main \`0301e7c6\`.

## 9. Successor

Insert this vertical codegree into the exact two-port HS factorization
\[
M=XDY
\]
from main \`f1b0fc0c\`.

The remaining tasks are now sharply separated:

1. **generic source pairs:** use (22) in the one-character \(S_4\) trace;
2. **constant-ratio partners:** at most three per fixed \((c,z)\), hence a
   bounded source-codegree term;
3. **common-factor boundaries:** at most two \(z\)'s per source, to be paid
   from the true boundary/atom mass;
4. retain the original \(1/(N_gN_h)\) inside the port coefficients.

No graph-theta/chord-rectangle realignment and no auxiliary second character
is used.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
